import { InvalidOrderError } from '../errors/OrderErrors';

export interface OrdersTableIndexContract {
  readonly indexName: string;
  readonly partitionKey: string;
  readonly sortKey: string;
  readonly projectionType: 'ALL' | 'KEYS_ONLY' | 'INCLUDE';
}

export interface OrdersTableContractDefinition {
  readonly tableName: string;
  readonly partitionKey: string;
  readonly sortKey: string | null;
  readonly attributes: Readonly<Record<string, string>>;
  readonly customerCreatedAtIndex: OrdersTableIndexContract;
  readonly billingMode: 'PAY_PER_REQUEST' | 'PROVISIONED';
}

export const ORDERS_TABLE_NAME = 'orders';
export const ORDERS_GSI_NAME = 'customerId-createdAt-index';

export const ORDER_ID_ATTRIBUTE = 'orderId';
export const CUSTOMER_ID_ATTRIBUTE = 'customerId';
export const CREATED_AT_ATTRIBUTE = 'createdAt';

export const ORDERS_CUSTOMER_CREATED_AT_INDEX = {
  indexName: ORDERS_GSI_NAME,
  partitionKey: CUSTOMER_ID_ATTRIBUTE,
  sortKey: CREATED_AT_ATTRIBUTE,
  projectionType: 'ALL',
} as const;

/**
 * Contrato lógico de almacenamiento. Los adaptadores pueden cambiar el nombre
 * físico de la tabla o del índice mediante configuración, pero no sus claves.
 */
export const ORDERS_TABLE_CONTRACT = {
  tableName: ORDERS_TABLE_NAME,
  partitionKey: ORDER_ID_ATTRIBUTE,
  sortKey: null,
  attributes: {
    orderId: ORDER_ID_ATTRIBUTE,
    customerId: CUSTOMER_ID_ATTRIBUTE,
    createdAt: CREATED_AT_ATTRIBUTE,
    status: 'status',
    items: 'items',
    total: 'total',
    updatedAt: 'updatedAt',
  },
  customerCreatedAtIndex: ORDERS_CUSTOMER_CREATED_AT_INDEX,
  indexes: {
    customerCreatedAt: ORDERS_CUSTOMER_CREATED_AT_INDEX,
  },
  globalSecondaryIndexes: {
    customerCreatedAt: ORDERS_CUSTOMER_CREATED_AT_INDEX,
  },
  billingMode: 'PAY_PER_REQUEST',
  consistentRead: false,
} as const;

export type OrdersTableContract = typeof ORDERS_TABLE_CONTRACT;
export type OrderTableContract = OrdersTableContract;

export const ORDER_TABLE_CONTRACT = ORDERS_TABLE_CONTRACT;
export const ordersTableContract = ORDERS_TABLE_CONTRACT;
export const ORDER_TABLE_NAME = ORDERS_TABLE_NAME;
export const ORDER_GSI_NAME = ORDERS_GSI_NAME;
export const CUSTOMER_CREATED_AT_INDEX_NAME = ORDERS_GSI_NAME;

export const ORDERS_TABLE_KEY_SCHEMA = [
  { AttributeName: ORDER_ID_ATTRIBUTE, KeyType: 'HASH' },
] as const;

export const ORDERS_TABLE_ATTRIBUTE_DEFINITIONS = [
  { AttributeName: ORDER_ID_ATTRIBUTE, AttributeType: 'S' },
  { AttributeName: CUSTOMER_ID_ATTRIBUTE, AttributeType: 'S' },
  { AttributeName: CREATED_AT_ATTRIBUTE, AttributeType: 'S' },
] as const;

export const ORDERS_TABLE_GLOBAL_SECONDARY_INDEXES = [
  {
    IndexName: ORDERS_CUSTOMER_CREATED_AT_INDEX.indexName,
    KeySchema: [
      { AttributeName: CUSTOMER_ID_ATTRIBUTE, KeyType: 'HASH' },
      { AttributeName: CREATED_AT_ATTRIBUTE, KeyType: 'RANGE' },
    ],
    Projection: { ProjectionType: 'ALL' },
  },
] as const;

export interface OrdersTableDefinition {
  TableName: string;
  BillingMode: 'PAY_PER_REQUEST';
  KeySchema: typeof ORDERS_TABLE_KEY_SCHEMA;
  AttributeDefinitions: typeof ORDERS_TABLE_ATTRIBUTE_DEFINITIONS;
  GlobalSecondaryIndexes: typeof ORDERS_TABLE_GLOBAL_SECONDARY_INDEXES;
}

export function buildOrdersTableDefinition(
  tableName: string = ORDERS_TABLE_NAME,
): OrdersTableDefinition {
  return {
    TableName: tableName,
    BillingMode: 'PAY_PER_REQUEST',
    KeySchema: ORDERS_TABLE_KEY_SCHEMA,
    AttributeDefinitions: ORDERS_TABLE_ATTRIBUTE_DEFINITIONS,
    GlobalSecondaryIndexes: ORDERS_TABLE_GLOBAL_SECONDARY_INDEXES,
  };
}

export interface OrdersCursor {
  orderId?: string;
  customerId?: string;
  createdAt?: string;
  [key: string]: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * El cursor es opaco para el cliente. Codifica la última clave evaluada por
 * DynamoDB y evita filtrar nombres internos de atributos en la API.
 */
export function encodeOrdersCursor(lastEvaluatedKey: Record<string, unknown>): string {
  if (!isRecord(lastEvaluatedKey) || Object.keys(lastEvaluatedKey).length === 0) {
    throw new InvalidOrderError('Cannot encode an empty pagination cursor');
  }
  return Buffer.from(JSON.stringify(lastEvaluatedKey), 'utf8').toString('base64url');
}

export function decodeOrdersCursor(cursor: string): Record<string, unknown> {
  if (typeof cursor !== 'string' || cursor.trim().length === 0) {
    throw new InvalidOrderError('The pagination cursor is invalid', [
      'cursor must be a non-empty base64url string',
    ]);
  }

  try {
    const serialized = Buffer.from(cursor, 'base64url').toString('utf8');
    const parsed: unknown = JSON.parse(serialized);
    if (!isRecord(parsed) || Object.keys(parsed).length === 0) {
      throw new Error('The cursor does not contain a key');
    }
    return parsed;
  } catch {
    throw new InvalidOrderError('The pagination cursor is invalid', [
      'cursor must contain a valid encoded key',
    ]);
  }
}

export const encodeCursor = encodeOrdersCursor;
export const decodeCursor = decodeOrdersCursor;