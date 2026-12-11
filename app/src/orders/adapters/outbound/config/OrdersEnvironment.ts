export const DEFAULT_PORT = 3000;
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';
export const DEFAULT_ORDERS_GSI_NAME = 'customerId-createdAt-index';

export interface OrdersEnvironment {
  readonly port: number;
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly ordersGsiName: string;
  readonly dynamoDbEndpoint?: string;
  readonly nodeEnv?: string;
  readonly region?: string;
  readonly tableName?: string;
  readonly customerIndexName?: string;
  readonly endpoint?: string;
  readonly isProduction?: boolean;
}

export interface OrdersEnvironmentValues {
  readonly port?: number | string;
  readonly awsRegion?: string;
  readonly ordersTableName?: string;
  readonly ordersGsiName?: string;
  readonly dynamoDbEndpoint?: string;
  readonly nodeEnv?: string;
}

export type OrdersEnvironmentInput =
  | OrdersEnvironment
  | OrdersEnvironmentValues
  | NodeJS.ProcessEnv;

export class OrdersEnvironmentError extends Error {
  public readonly code = 'ORDERS_ENVIRONMENT_INVALID';

  constructor(
    message: string,
    public readonly variableName?: string,
  ) {
    super(message);
    this.name = 'OrdersEnvironmentError';
  }
}

export function buildOrdersEnvironment(
  values: OrdersEnvironmentValues = {},
): OrdersEnvironment {
  const port = normalizePort(values.port);
  const awsRegion = normalizeText(values.awsRegion, DEFAULT_AWS_REGION);
  const ordersTableName = normalizeText(
    values.ordersTableName,
    DEFAULT_ORDERS_TABLE_NAME,
  );
  const ordersGsiName = normalizeText(
    values.ordersGsiName,
    DEFAULT_ORDERS_GSI_NAME,
  );
  const dynamoDbEndpoint = normalizeOptionalText(values.dynamoDbEndpoint);
  const nodeEnv = normalizeText(values.nodeEnv, 'development');

  return {
    port,
    awsRegion,
    ordersTableName,
    ordersGsiName,
    dynamoDbEndpoint,
    nodeEnv,
    region: awsRegion,
    tableName: ordersTableName,
    customerIndexName: ordersGsiName,
    endpoint: dynamoDbEndpoint,
    isProduction: nodeEnv === 'production',
  };
}

export function loadOrdersEnvironment(
  source: NodeJS.ProcessEnv = process.env,
): OrdersEnvironment {
  const endpoint =
    readText(source.DYNAMODB_ENDPOINT) ??
    readText(source.AWS_ENDPOINT_URL_DYNAMODB);

  return buildOrdersEnvironment({
    port: readText(source.PORT),
    awsRegion:
      readText(source.AWS_REGION) ?? readText(source.AWS_DEFAULT_REGION),
    ordersTableName: readText(source.ORDERS_TABLE_NAME),
    ordersGsiName: readText(source.ORDERS_GSI_NAME),
    dynamoDbEndpoint: endpoint,
    nodeEnv: readText(source.NODE_ENV),
  });
}

export function resolveOrdersEnvironment(
  source?: OrdersEnvironmentInput,
): OrdersEnvironment {
  if (isOrdersEnvironment(source)) {
    return source;
  }
  if (isOrdersEnvironmentValues(source)) {
    return buildOrdersEnvironment(source);
  }
  return loadOrdersEnvironment(source as NodeJS.ProcessEnv | undefined);
}

export function isOrdersEnvironment(
  value: unknown,
): value is OrdersEnvironment {
  if (!isRecord(value)) {
    return false;
  }
  return (
    typeof value.port === 'number' &&
    typeof value.awsRegion === 'string' &&
    typeof value.ordersTableName === 'string' &&
    typeof value.ordersGsiName === 'string'
  );
}

export const readOrdersEnvironment = loadOrdersEnvironment;
export const getOrdersEnvironment = loadOrdersEnvironment;
export const loadOrdersConfig = loadOrdersEnvironment;

export const OrdersEnvironment = {
  create: buildOrdersEnvironment,
  load: loadOrdersEnvironment,
  fromEnv: loadOrdersEnvironment,
  fromProcessEnv: loadOrdersEnvironment,
  from(source?: OrdersEnvironmentInput): OrdersEnvironment {
    return resolveOrdersEnvironment(source);
  },
};

function isOrdersEnvironmentValues(
  value: unknown,
): value is OrdersEnvironmentValues {
  if (!isRecord(value) || isOrdersEnvironment(value)) {
    return false;
  }
  return (
    'port' in value ||
    'awsRegion' in value ||
    'ordersTableName' in value ||
    'ordersGsiName' in value ||
    'dynamoDbEndpoint' in value ||
    'nodeEnv' in value
  );
}

function normalizePort(value: number | string | undefined): number {
  if (value === undefined || value === '') {
    return DEFAULT_PORT;
  }
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new OrdersEnvironmentError(
      'PORT must be an integer between 1 and 65535',
      'PORT',
    );
  }
  return parsed;
}

function normalizeText(
  value: string | undefined,
  fallback: string,
): string {
  const normalized = readText(value);
  return normalized ?? fallback;
}

function normalizeOptionalText(
  value: string | undefined,
): string | undefined {
  return readText(value);
}

function readText(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}