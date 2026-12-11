import { InvalidOrderError } from '../errors/OrderErrors';

/**
 * Estados habituales del ciclo de vida de un pedido. El tipo permanece abierto
 * para que los adaptadores puedan incorporar estados propios sin romper el
 * contrato de persistencia.
 */
export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  PAID: 'PAID',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  CANCELED: 'CANCELED',
  REFUNDED: 'REFUNDED',
} as const;

export type KnownOrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
export type OrderStatus = string;

export const DEFAULT_ORDER_STATUS: OrderStatus = OrderStatus.PENDING;
export const ORDER_STATUSES: readonly string[] = Object.values(OrderStatus);

/** Línea de pedido expuesta por la API y almacenada dentro del agregado. */
export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export type OrderItemInput = OrderItem;

export interface CreateOrderCommand {
  customerId: string;
  items: OrderItemInput[];
}

export interface UpdateOrderCommand {
  status?: OrderStatus;
  items?: OrderItemInput[];
}

export interface UpdateOrderStatusCommand {
  status: OrderStatus;
}

export interface ListOrdersQuery {
  customerId: string;
  limit?: number;
  cursor?: string;
}

export interface OrderPage {
  orders: Order[];
  nextCursor?: string;
}

export interface OrderProps {
  orderId: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItemInput[];
  total?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateOrderParams {
  orderId: string;
  customerId: string;
  items: OrderItemInput[];
  createdAt: string;
  status?: OrderStatus;
  updatedAt?: string;
}

export interface OrderSnapshot {
  orderId: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  createdAt: string;
  updatedAt: string;
}

export type OrderResponse = OrderSnapshot;
export type CreateOrderRequest = CreateOrderCommand;
export type UpdateOrderRequest = UpdateOrderCommand;
export type ListOrdersInput = ListOrdersQuery;
export type ListOrdersResult = OrderPage;

export interface OrderPageResponse {
  orders: OrderResponse[];
  nextCursor?: string;
}

function requireText(value: string, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidOrderError(`The field ${field} is required`, [
      `${field} must be a non-empty string`,
    ]);
  }
  return value.trim();
}

function normalizeStatus(status: OrderStatus): OrderStatus {
  if (typeof status !== 'string' || status.trim().length === 0) {
    throw new InvalidOrderError('The order status is required', [
      'status must be a non-empty string',
    ]);
  }
  return status.trim().toUpperCase();
}

function normalizeTimestamp(value: string, field: string): string {
  if (
    typeof value !== 'string' ||
    value.trim().length === 0 ||
    Number.isNaN(Date.parse(value))
  ) {
    throw new InvalidOrderError(`The field ${field} is not a valid date`, [
      `${field} must be an ISO 8601 compatible date`,
    ]);
  }
  return value;
}

function normalizeItems(items: readonly OrderItemInput[]): OrderItem[] {
  if (!Array.isArray(items) || items.length === 0) {
    throw new InvalidOrderError('An order must contain at least one item', [
      'items must be a non-empty array',
    ]);
  }

  return items.map((item, index) => {
    if (!item || typeof item.productId !== 'string' || item.productId.trim().length === 0) {
      throw new InvalidOrderError(`The item at position ${index} has no product`, [
        `items[${index}].productId must be a non-empty string`,
      ]);
    }
    if (!Number.isSafeInteger(item.quantity) || item.quantity <= 0) {
      throw new InvalidOrderError(`The quantity for ${item.productId} is invalid`, [
        `items[${index}].quantity must be a positive integer`,
      ]);
    }
    if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
      throw new InvalidOrderError(`The unit price for ${item.productId} is invalid`, [
        `items[${index}].unitPrice must be a finite number greater than or equal to zero`,
      ]);
    }

    return {
      productId: item.productId.trim(),
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    };
  });
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateOrderTotal(items: readonly OrderItemInput[]): number {
  const total = items.reduce(
    (accumulator, item) => accumulator + item.quantity * item.unitPrice,
    0,
  );
  return roundMoney(total);
}

/**
 * Agregado que protege las invariantes de un pedido. Expone la reconstrucción
 * desde persistencia y la proyección a primitivos; las operaciones de negocio
 * sobre el pedido viven en los servicios del núcleo.
 */
export class Order {
  public readonly orderId: string;
  public readonly customerId: string;
  public status: OrderStatus;
  public items: OrderItem[];
  public total: number;
  public readonly createdAt: string;
  public updatedAt: string;

  constructor(props: OrderProps) {
    this.orderId = requireText(props.orderId, 'orderId');
    this.customerId = requireText(props.customerId, 'customerId');
    this.status = normalizeStatus(props.status);
    this.items = normalizeItems(props.items);
    this.total = calculateOrderTotal(this.items);
    this.createdAt = normalizeTimestamp(props.createdAt, 'createdAt');
    this.updatedAt = normalizeTimestamp(props.updatedAt ?? props.createdAt, 'updatedAt');
  }

  static rehydrate(props: OrderProps): Order {
    return new Order(props);
  }

  static fromPrimitives(props: OrderProps): Order {
    return new Order(props);
  }

  static fromSnapshot(snapshot: OrderSnapshot): Order {
    return new Order(snapshot);
  }

  static calculateTotal(items: readonly OrderItemInput[]): number {
    return calculateOrderTotal(items);
  }

  get id(): string {
    return this.orderId;
  }

  replaceItems(items: OrderItemInput[], updatedAt: string): Order {
    this.items = normalizeItems(items);
    this.total = calculateOrderTotal(this.items);
    this.updatedAt = normalizeTimestamp(updatedAt, 'updatedAt');
    return this;
  }

  hasStatus(status: OrderStatus): boolean {
    return this.status === normalizeStatus(status);
  }

  toPrimitives(): OrderSnapshot {
    return {
      orderId: this.orderId,
      customerId: this.customerId,
      status: this.status,
      items: this.items.map((item) => ({ ...item })),
      total: this.total,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  toJSON(): OrderSnapshot {
    return this.toPrimitives();
  }
}