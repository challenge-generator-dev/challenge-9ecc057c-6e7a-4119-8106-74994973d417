import {
  Order,
  type OrderItemInput,
  type OrderStatus,
} from '../../../core/domain/models/Order';

/**
 * Representación plana de una orden tal como se almacena en DynamoDB.
 * Los nombres coinciden con los atributos de la tabla y del índice por cliente.
 */
export interface OrderRecord {
  orderId: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItemRecord[];
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItemRecord {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export type OrderRecordItem = OrderItemRecord;
export type DynamoOrderRecord = OrderRecord;
export type OrderPersistenceRecord = OrderRecord;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requiredString(value: unknown, attribute: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Invalid DynamoDB order record: ${attribute} is required`);
  }
  return value;
}

function requiredNumber(value: unknown, attribute: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Invalid DynamoDB order record: ${attribute} must be a number`);
  }
  return value;
}

function toItemRecord(item: OrderItemInput): OrderItemRecord {
  return {
    productId: item.productId,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  };
}

function readItem(value: unknown, index: number): OrderItemRecord {
  if (!isRecord(value)) {
    throw new Error(
      `Invalid DynamoDB order record: items[${index}] must be an object`,
    );
  }

  return {
    productId: requiredString(value.productId, `items[${index}].productId`),
    quantity: requiredNumber(value.quantity, `items[${index}].quantity`),
    unitPrice: requiredNumber(value.unitPrice, `items[${index}].unitPrice`),
  };
}

/**
 * Convierte el agregado a un elemento apto para PutItem o UpdateItem.
 * Se copian los productos para evitar compartir colecciones mutables con el dominio.
 */
export function toOrderRecord(order: Order): OrderRecord {
  return {
    orderId: order.orderId,
    customerId: order.customerId,
    status: order.status,
    items: order.items.map(toItemRecord),
    total: order.total,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

/**
 * Reconstruye el agregado desde un elemento DynamoDB. La validación de forma
 * protege la frontera de persistencia; las invariantes siguen perteneciendo a Order.
 */
export function toDomainOrder(
  record: OrderRecord | Record<string, unknown>,
): Order {
  if (!isRecord(record)) {
    throw new Error('Invalid DynamoDB order record: expected an object');
  }

  if (!Array.isArray(record.items)) {
    throw new Error('Invalid DynamoDB order record: items must be an array');
  }

  return Order.rehydrate({
    orderId: requiredString(record.orderId, 'orderId'),
    customerId: requiredString(record.customerId, 'customerId'),
    status: requiredString(record.status, 'status'),
    items: record.items.map(readItem),
    total: requiredNumber(record.total, 'total'),
    createdAt: requiredString(record.createdAt, 'createdAt'),
    updatedAt: requiredString(record.updatedAt, 'updatedAt'),
  });
}

export const orderToRecord = toOrderRecord;
export const recordToOrder = toDomainOrder;

export const toOrder = toDomainOrder;
export const toDomain = toDomainOrder;
export const fromOrderRecord = toDomainOrder;
export const mapRecordToOrder = toDomainOrder;
export const mapOrderRecordToDomain = toDomainOrder;

export const fromOrder = toOrderRecord;
export const toPersistence = toOrderRecord;
export const toPersistenceRecord = toOrderRecord;
export const mapOrderToRecord = toOrderRecord;

/**
 * Fachada opcional para adaptadores que prefieren agrupar el mapeo en un objeto.
 */
export class OrderRecordMapper {
  static toRecord(order: Order): OrderRecord {
    return toOrderRecord(order);
  }

  static toPersistence(order: Order): OrderRecord {
    return toOrderRecord(order);
  }

  static toDomain(record: OrderRecord | Record<string, unknown>): Order {
    return toDomainOrder(record);
  }

  static toOrder(record: OrderRecord | Record<string, unknown>): Order {
    return toDomainOrder(record);
  }

  toRecord(order: Order): OrderRecord {
    return toOrderRecord(order);
  }

  toDomain(record: OrderRecord | Record<string, unknown>): Order {
    return toDomainOrder(record);
  }
}