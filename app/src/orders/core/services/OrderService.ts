// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidOrderError, OrderNotFoundError } from '../domain/errors/OrderErrors';
import {
  Order,
  OrderItemInput,
  OrderStatus,
  UpdateOrderCommand,
  UpdateOrderStatusCommand,
} from '../domain/models/Order';
import { Clock } from '../domain/ports/Clock';
import { IdGenerator, validateGeneratedOrderId } from '../domain/ports/IdGenerator';
import { OrderRepository } from '../domain/ports/OrderRepository';
import {
  CreateOrderInput,
  OrderUseCases,
  UpdateOrderInput,
} from '../domain/ports/OrderUseCases';

/**
 * Error de validación de frontera de aplicación. Se mantiene separado de los
 * errores de persistencia para que los adaptadores HTTP lo traduzcan a 400.
 */
export class ValidationError extends Error {
  public readonly code = 'VALIDATION_ERROR';
  public readonly statusCode = 400;
  public readonly details: string[];

  constructor(message: string, details: string[] = []) {
    super(message);
    this.name = 'ValidationError';
    this.details = details;
  }

  toResponse(): { code: string; message: string; details?: string[] } {
    return {
      code: this.code,
      message: this.message,
      ...(this.details.length > 0 ? { details: this.details } : {}),
    };
  }
}

function requireText(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new ValidationError(`${field} is required`, [
      `${field} must be a non-empty string`,
    ]);
  }
  return value.trim();
}

function normalizeItems(items: unknown): OrderItemInput[] {
  if (!Array.isArray(items) || items.length === 0) {
    throw new ValidationError('The order must contain at least one item', [
      'items must be a non-empty array',
    ]);
  }

  const details: string[] = [];
  const normalized = items.map((rawItem, index) => {
    if (typeof rawItem !== 'object' || rawItem === null) {
      details.push(`items[${index}] must be an object`);
      return { productId: '', quantity: 0, unitPrice: 0 };
    }

    const item = rawItem as Partial<OrderItemInput>;
    const productId =
      typeof item.productId === 'string' ? item.productId.trim() : '';
    if (productId.length === 0) {
      details.push(`items[${index}].productId must be a non-empty string`);
    }
    if (
      typeof item.quantity !== 'number' ||
      !Number.isInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      details.push(`items[${index}].quantity must be a positive integer`);
    }
    if (
      typeof item.unitPrice !== 'number' ||
      !Number.isFinite(item.unitPrice) ||
      item.unitPrice < 0
    ) {
      details.push(`items[${index}].unitPrice must be a non-negative number`);
    }

    return {
      productId,
      quantity: typeof item.quantity === 'number' ? item.quantity : 0,
      unitPrice: typeof item.unitPrice === 'number' ? item.unitPrice : 0,
    };
  });

  if (details.length > 0) {
    throw new ValidationError('The order items are invalid', details);
  }
  return normalized;
}

/**
 * Casos de uso de escritura y consulta puntual. El servicio valida comandos,
 * calcula invariantes del agregado y delega la persistencia en el puerto.
 */
export class OrderService implements OrderUseCases {
  constructor(
    private readonly repository: OrderRepository,
    private readonly ids: IdGenerator,
    private readonly clock: Clock,
  ) {}

  async create(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): create');
  }

  async get(orderId: string): Promise<Order> {
    throw new Error('TODO(reto): get');
  }

  async update(orderId: string, input: UpdateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): update');
  }

  async delete(orderId: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  async createOrder(command: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): createOrder');
  }

  async getOrderById(orderId: string): Promise<Order> {
    throw new Error('TODO(reto): getOrderById');
  }

  async updateOrder(orderId: string, command: UpdateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): updateOrder');
  }

  async deleteOrder(orderId: string): Promise<void> {
    throw new Error('TODO(reto): deleteOrder');
  }

  async updateOrderStatus(
    orderId: string,
    command: UpdateOrderStatusCommand,
  ): Promise<Order> {
    throw new Error('TODO(reto): updateOrderStatus');
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<Order> {
    throw new Error('TODO(reto): updateStatus');
  }

  private now(): string {
    throw new Error('TODO(reto): now');
  }
}