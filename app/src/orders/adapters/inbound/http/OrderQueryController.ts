// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Request, Response, Router } from 'express';

import { InvalidOrderError } from '../../../core/domain/errors/OrderErrors';
import type {
  ListOrdersInput,
  Order,
  OrderPageResponse,
  OrderResponse,
} from '../../../core/domain/models/Order';
import type { ListOrdersUseCase } from '../../../core/domain/ports/ListOrdersUseCase';
import { InvalidCursorError } from '../../../core/services/ListOrders';
import { ValidationError } from '../../../core/services/OrderService';

export type HttpRequest = Request;
export type HttpResponse = Response;

interface ErrorBody {
  code: string;
  message: string;
  details?: string[];
}

/**
 * Adaptador HTTP de la consulta paginada. La validación de forma de la query
 * string se resuelve aquí; las reglas de paginación permanecen en el caso de
 * uso para que también apliquen a otros adaptadores.
 */
export class OrderQueryController {
  constructor(private readonly useCase: ListOrdersUseCase) {}

  registerRoutes(router: Router): void {
    router.get('/orders', (req, res) => {
      throw new Error('TODO(reto): get');
    });
  }

  async list(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  private readCustomerId(value: unknown): string {
    throw new Error('TODO(reto): readCustomerId');
  }

  private readLimit(value: unknown): number | undefined {
    throw new Error('TODO(reto): readLimit');
  }

  private readCursor(value: unknown): string | undefined {
    throw new Error('TODO(reto): readCursor');
  }

  private handleError(res: HttpResponse, error: unknown): void {
    throw new Error('TODO(reto): handleError');
  }
}

function readSingleQueryValue(
  value: unknown,
  parameterName: string,
): string | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== 'string') {
    throw new ValidationError('Invalid query parameters', [
      `${parameterName} must be a single value`,
    ]);
  }
  return value;
}

function toOrderResponse(order: Order): OrderResponse {
  return {
    orderId: order.orderId,
    customerId: order.customerId,
    status: order.status,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
    total: order.total,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

function buildErrorBody(
  code: string,
  message: string,
  details?: string[],
): ErrorBody {
  if (details !== undefined && details.length > 0) {
    return { code, message, details };
  }
  return { code, message };
}

function isClientError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as { statusCode?: unknown }).statusCode === 400
  );
}

function buildUnknownErrorBody(error: unknown): ErrorBody {
  const candidate = error as {
    code?: unknown;
    message?: unknown;
    details?: unknown;
  };
  const code =
    typeof candidate.code === 'string' ? candidate.code : 'VALIDATION_ERROR';
  const message =
    typeof candidate.message === 'string'
      ? candidate.message
      : 'The query parameters are invalid';
  const details = Array.isArray(candidate.details)
    ? candidate.details.filter(
        (detail): detail is string => typeof detail === 'string',
      )
    : undefined;
  return buildErrorBody(code, message, details);
}