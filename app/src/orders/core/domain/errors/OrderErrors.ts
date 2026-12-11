export interface OrderErrorResponse {
  code: string;
  message: string;
  details?: string[];
}

/**
 * Raíz de los errores de negocio. Los adaptadores HTTP solo necesitan conocer
 * el código, el estado y el mensaje para construir una respuesta segura.
 */
export abstract class OrderDomainError extends Error {
  public abstract readonly code: string;
  public abstract readonly statusCode: number;
  public readonly details: string[];

  protected constructor(message: string, details: string[] = []) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = new.target.name;
    this.details = [...details];
  }

  toResponse(): OrderErrorResponse {
    const response: OrderErrorResponse = {
      code: this.code,
      message: this.message,
    };
    if (this.details.length > 0) {
      response.details = [...this.details];
    }
    return response;
  }
}

export class OrderNotFoundError extends OrderDomainError {
  public readonly code: string = 'ORDER_NOT_FOUND';
  public readonly statusCode: number = 404;
  public readonly orderId?: string;

  constructor(orderId?: string) {
    super(
      orderId
        ? `Order ${orderId} was not found`
        : 'The requested order was not found',
    );
    this.orderId = orderId;
  }
}

export class InvalidOrderError extends OrderDomainError {
  public readonly code: string = 'INVALID_ORDER_DATA';
  public readonly statusCode: number = 400;

  constructor(message: string, details: string[] = []) {
    super(message, details);
  }
}

export class OrderConflictError extends OrderDomainError {
  public readonly code: string = 'ORDER_CONFLICT';
  public readonly statusCode: number = 409;

  constructor(message: string, details: string[] = []) {
    super(message, details);
  }
}

export class OrderAlreadyExistsError extends OrderConflictError {
  public readonly code: string = 'ORDER_ALREADY_EXISTS';
  public readonly orderId: string;

  constructor(orderId: string) {
    super(`Order ${orderId} already exists`, [
      'Use a different identifier or update the existing order',
    ]);
    this.orderId = orderId;
  }
}

export class InvalidOrderStatusTransitionError extends OrderConflictError {
  public readonly code: string = 'INVALID_ORDER_STATUS_TRANSITION';
  public readonly currentStatus: string;
  public readonly requestedStatus: string;

  constructor(currentStatus: string, requestedStatus: string) {
    super(`Cannot change an order from ${currentStatus} to ${requestedStatus}`, [
      `currentStatus: ${currentStatus}`,
      `requestedStatus: ${requestedStatus}`,
    ]);
    this.currentStatus = currentStatus;
    this.requestedStatus = requestedStatus;
  }
}

export class OrderPersistenceError extends OrderDomainError {
  public readonly code: string = 'ORDER_PERSISTENCE_ERROR';
  public readonly statusCode: number = 500;
  public readonly originalError?: unknown;

  constructor(message = 'The order could not be persisted', originalError?: unknown) {
    super(message);
    this.originalError = originalError;
  }
}

export function isOrderDomainError(error: unknown): error is OrderDomainError {
  return error instanceof OrderDomainError;
}

export function isOrderNotFoundError(error: unknown): error is OrderNotFoundError {
  return error instanceof OrderNotFoundError;
}

export function isInvalidOrderError(error: unknown): error is InvalidOrderError {
  return error instanceof InvalidOrderError;
}

export function isOrderConflictError(error: unknown): error is OrderConflictError {
  return error instanceof OrderConflictError;
}

export {
  InvalidOrderError as InvalidOrderDataError,
  InvalidOrderError as ValidationError,
  OrderNotFoundError as OrderDoesNotExistError,
};