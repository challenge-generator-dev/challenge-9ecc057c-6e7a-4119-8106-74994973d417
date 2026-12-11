import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  isOrdersEnvironment,
  resolveOrdersEnvironment,
  type OrdersEnvironment,
  type OrdersEnvironmentInput,
} from '../adapters/outbound/config/OrdersEnvironment';
import {
  createDynamoDbClient,
  createDynamoDbDocumentClient,
} from '../adapters/outbound/config/dynamoDbClient';
import { DynamoOrderRepository } from '../adapters/outbound/persistence/DynamoOrderRepository';
import { DynamoOrdersTableVerifier } from '../adapters/outbound/persistence/DynamoOrdersTableVerifier';
import { SystemClock } from '../adapters/outbound/system/SystemClock';
import { SystemIdGenerator } from '../adapters/outbound/system/SystemIdGenerator';
import type { Clock } from '../core/domain/ports/Clock';
import type { IdGenerator } from '../core/domain/ports/IdGenerator';
import { OrdersTableSchema } from '../core/domain/schema/OrdersTableSchema';

/**
 * Opciones de composición. El contenedor solo ensambla infraestructura
 * compartida: los casos de uso y controladores se construyen con sus propias
 * piezas y reciben estas dependencias por constructor.
 */
export interface OrdersContainerOptions {
  readonly environment?: OrdersEnvironmentInput;
  readonly config?: OrdersEnvironmentInput;
  readonly dynamoDbClient?: DynamoDBDocumentClient;
  readonly documentClient?: DynamoDBDocumentClient;
  readonly dynamoDbBaseClient?: DynamoDBClient;
  readonly baseClient?: DynamoDBClient;
  readonly orderRepository?: DynamoOrderRepository;
  readonly repository?: DynamoOrderRepository;
  readonly tableVerifier?: DynamoOrdersTableVerifier;
  readonly tableSchema?: OrdersTableSchema;
  readonly idGenerator?: SystemIdGenerator;
  readonly clock?: Clock;
}

export interface OrdersContainer {
  readonly environment: OrdersEnvironment;
  readonly dynamoDbClient: DynamoDBDocumentClient;
  readonly documentClient: DynamoDBDocumentClient;
  readonly dynamoDbBaseClient: DynamoDBClient;
  readonly baseClient: DynamoDBClient;
  readonly ordersTableSchema: OrdersTableSchema;
  readonly tableSchema: OrdersTableSchema;
  readonly orderRepository: DynamoOrderRepository;
  readonly ordersRepository: DynamoOrderRepository;
  readonly repository: DynamoOrderRepository;
  readonly idGenerator: IdGenerator;
  readonly clock: Clock;
  readonly tableVerifier: DynamoOrdersTableVerifier;
  readonly ordersTableVerifier: DynamoOrdersTableVerifier;
}

export type OrdersContainerInput =
  | OrdersContainerOptions
  | OrdersEnvironmentInput;

export type OrdersModule = OrdersContainer;
export type OrdersDependencies = OrdersContainer;
export type OrdersComposition = OrdersContainer;

export function createOrdersContainer(
  options: OrdersContainerInput = {},
  clientOverride?: DynamoDBDocumentClient | DynamoDBClient,
): OrdersContainer {
  const normalized = applyClientOverride(
    normalizeContainerOptions(options),
    clientOverride,
  );
  const environment = resolveOrdersEnvironment(
    normalized.environment ?? normalized.config,
  );
  const baseClient =
    normalized.dynamoDbBaseClient ??
    normalized.baseClient ??
    createDynamoDbClient(environment);
  const documentClient =
    normalized.dynamoDbClient ??
    normalized.documentClient ??
    createDynamoDbDocumentClient(baseClient);
  const tableSchema = normalized.tableSchema ?? new OrdersTableSchema();
  const idGenerator = normalized.idGenerator ?? new SystemIdGenerator();
  const clock = normalized.clock ?? new SystemClock();
  const orderRepository =
    normalized.orderRepository ??
    normalized.repository ??
    new DynamoOrderRepository(
      documentClient,
      environment.ordersTableName,
      environment.ordersGsiName,
    );
  const tableVerifier =
    normalized.tableVerifier ??
    new DynamoOrdersTableVerifier(
      baseClient as unknown as ConstructorParameters<typeof DynamoOrdersTableVerifier>[0],
      environment.ordersTableName,
    );

  return {
    environment,
    dynamoDbClient: documentClient,
    documentClient,
    dynamoDbBaseClient: baseClient,
    baseClient,
    ordersTableSchema: tableSchema,
    tableSchema,
    orderRepository,
    ordersRepository: orderRepository,
    repository: orderRepository,
    idGenerator,
    clock,
    tableVerifier,
    ordersTableVerifier: tableVerifier,
  };
}

export const buildOrdersContainer = createOrdersContainer;
export const createOrdersModule = createOrdersContainer;
export const buildOrdersModule = createOrdersContainer;
export const createOrdersComposition = createOrdersContainer;
export const createOrdersDependencies = createOrdersContainer;
export const createContainer = createOrdersContainer;
export const ordersContainer = createOrdersContainer;

let defaultOrdersContainer: OrdersContainer | undefined;

export function getOrdersContainer(
  options?: OrdersContainerInput,
  clientOverride?: DynamoDBDocumentClient | DynamoDBClient,
): OrdersContainer {
  if (defaultOrdersContainer === undefined) {
    defaultOrdersContainer = createOrdersContainer(options, clientOverride);
  }
  return defaultOrdersContainer;
}

export default createOrdersContainer;

function normalizeContainerOptions(
  input: OrdersContainerInput,
): OrdersContainerOptions {
  if (isOrdersEnvironment(input)) {
    return { environment: input };
  }
  if (isOrdersContainerOptions(input)) {
    return input;
  }
  return {
    environment: resolveOrdersEnvironment(input as OrdersEnvironmentInput),
  };
}

function isOrdersContainerOptions(
  value: unknown,
): value is OrdersContainerOptions {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const optionKeys: Array<keyof OrdersContainerOptions> = [
    'environment',
    'config',
    'dynamoDbClient',
    'documentClient',
    'dynamoDbBaseClient',
    'baseClient',
    'orderRepository',
    'repository',
    'tableVerifier',
    'tableSchema',
    'idGenerator',
    'clock',
  ];
  return optionKeys.some((key) => key in value);
}

function applyClientOverride(
  options: OrdersContainerOptions,
  client?: DynamoDBDocumentClient | DynamoDBClient,
): OrdersContainerOptions {
  if (client === undefined) {
    return options;
  }
  if (client instanceof DynamoDBClient) {
    return {
      ...options,
      dynamoDbBaseClient: options.dynamoDbBaseClient ?? client,
    };
  }
  return {
    ...options,
    dynamoDbClient: options.dynamoDbClient ?? client,
  };
}