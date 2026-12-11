import type { NextFunction, Request, Response } from 'express';
import { OrderDomainError } from '../../orders/core/domain/errors/OrderErrors';

/**
 * Forma publica de los errores que cruzan la frontera HTTP. El contrato es el
 * mismo para validaciones, ordenes inexistentes y fallos inesperados, de modo
 * que los consumidores de la API puedan tratar todos los errores igual.
 */
export interface HttpErrorResponseBody {
  code: string;
  message: string;
  details?: string[];
}

export interface NormalizedHttpError {
  statusCode: number;
  body: HttpErrorResponseBody;
  isServerError: boolean;
}

/** Alias local para tratar de forma uniforme los errores del dominio. */
export type OrderError = OrderDomainError;

const INTERNAL_ERROR_CODE = 'INTERNAL_ERROR';
const INTERNAL_ERROR_MESSAGE = 'An unexpected error occurred';
const REQUEST_ERROR_CODE = 'REQUEST_ERROR';
const INVALID_JSON_CODE = 'INVALID_JSON_BODY';
const PAYLOAD_TOO_LARGE_CODE = 'PAYLOAD_TOO_LARGE';
const DEFAULT_CLIENT_MESSAGE = 'The request could not be processed';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeStatusCode(value: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    return undefined;
  }
  if (value < 400 || value > 599) {
    return undefined;
  }
  return value;
}

function readDetails(source: Record<string, unknown>): string[] | undefined {
  const rawDetails = source.details;
  if (!Array.isArray(rawDetails)) {
    return undefined;
  }
  const details = rawDetails.filter(
    (detail): detail is string =>
      typeof detail === 'string' && detail.trim().length > 0,
  );
  return details.length > 0 ? details : undefined;
}

function readMessage(value: unknown, fallback: string): string {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }
  return fallback;
}

function readCode(value: unknown, fallback: string): string {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value.trim();
  }
  return fallback;
}

/**
 * Los errores de body-parser llegan como objetos planos con una propiedad
 * `type`. Se traducen a respuestas controladas para no devolver el stack de
 * Express cuando el JSON del cliente esta mal formado.
 */
function isBodyParserError(
  error: unknown,
): error is Record<string, unknown> & { type: string } {
  return (
    isRecord(error) &&
    typeof error.type === 'string' &&
    error.type.startsWith('entity.')
  );
}

function normalizeBodyParserError(
  error: Record<string, unknown> & { type: string },
): NormalizedHttpError {
  if (error.type === 'entity.too.large') {
    return {
      statusCode: 413,
      isServerError: false,
      body: {
        code: PAYLOAD_TOO_LARGE_CODE,
        message: 'The request payload exceeds the allowed size',
      },
    };
  }

  if (error.type === 'entity.parse.failed') {
    return {
      statusCode: 400,
      isServerError: false,
      body: {
        code: INVALID_JSON_CODE,
        message: 'The request body is not valid JSON',
      },
    };
  }

  return {
    statusCode: 400,
    isServerError: false,
    body: {
      code: REQUEST_ERROR_CODE,
      message: 'The request body could not be read',
    },
  };
}

export function isOrderDomainError(error: unknown): error is OrderDomainError {
  return error instanceof OrderDomainError;
}

/**
 * Convierte cualquier error en un estado HTTP y un cuerpo estable. Los errores
 * de dominio aportan su propio codigo y estado; los errores de aplicacion con
 * forma compatible (statusCode, code, details) se respetan; el resto se trata
 * como fallo interno sin filtrar mensajes ni detalles de infraestructura.
 */
export function normalizeError(error: unknown): NormalizedHttpError {
  if (isOrderDomainError(error)) {
    const statusCode = normalizeStatusCode(error.statusCode) ?? 500;
    const code = readCode(error.code, INTERNAL_ERROR_CODE);

    if (statusCode >= 500) {
      return {
        statusCode,
        isServerError: true,
        body: { code, message: INTERNAL_ERROR_MESSAGE },
      };
    }

    const details = error.details.length > 0 ? error.details : undefined;
    return {
      statusCode,
      isServerError: false,
      body: {
        code,
        message: readMessage(error.message, DEFAULT_CLIENT_MESSAGE),
        ...(details ? { details } : {}),
      },
    };
  }

  if (isBodyParserError(error)) {
    return normalizeBodyParserError(error);
  }

  if (isRecord(error)) {
    const statusCode = normalizeStatusCode(error.statusCode ?? error.status);
    if (statusCode !== undefined) {
      const isServerError = statusCode >= 500;
      const code = readCode(
        error.code,
        isServerError ? INTERNAL_ERROR_CODE : REQUEST_ERROR_CODE,
      );
      const details = isServerError ? undefined : readDetails(error);
      return {
        statusCode,
        isServerError,
        body: {
          code,
          message: isServerError
            ? INTERNAL_ERROR_MESSAGE
            : readMessage(error.message, DEFAULT_CLIENT_MESSAGE),
          ...(details ? { details } : {}),
        },
      };
    }
  }

  return {
    statusCode: 500,
    isServerError: true,
    body: { code: INTERNAL_ERROR_CODE, message: INTERNAL_ERROR_MESSAGE },
  };
}

export function toErrorResponse(error: unknown): HttpErrorResponseBody {
  return normalizeError(error).body;
}

/**
 * Helper reutilizable por controladores que atrapan sus propios errores pero
 * quieren delegar la traduccion HTTP en un unico lugar.
 */
export function sendErrorResponse(
  res: Response,
  error: unknown,
): NormalizedHttpError {
  const normalized = normalizeError(error);
  if (!res.headersSent) {
    res.status(normalized.statusCode).json(normalized.body);
  }
  return normalized;
}

/**
 * Middleware final de Express. Debe registrarse despues de todas las rutas;
 * si la respuesta ya comenzo se delega en el manejador por defecto del
 * framework para no escribir dos veces la misma respuesta.
 */
export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  const normalized = sendErrorResponse(res, error);
  if (normalized.isServerError) {
    console.error(
      '[http] ' +
        req.method +
        ' ' +
        req.originalUrl +
        ' failed with status ' +
        normalized.statusCode,
      error,
    );
  }
}

/** Respuesta uniforme para rutas no registradas. */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    code: 'ROUTE_NOT_FOUND',
    message:
      'Route ' + req.method + ' ' + req.originalUrl + ' was not found',
  });
}

export default errorHandler;