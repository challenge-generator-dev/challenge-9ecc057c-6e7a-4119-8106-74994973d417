import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  resolveOrdersEnvironment,
  type OrdersEnvironmentInput,
} from './OrdersEnvironment';

const DOCUMENT_CLIENT_OPTIONS = {
  marshallOptions: {
    removeUndefinedValues: true,
    convertClassInstanceToMap: false,
    convertEmptyValues: false,
  },
  unmarshallOptions: {
    wrapNumbers: false,
  },
} as const;

export function buildDynamoDbClientConfig(
  environment?: OrdersEnvironmentInput,
): DynamoDBClientConfig {
  const resolved = resolveOrdersEnvironment(environment);
  const config: DynamoDBClientConfig = {
    region: resolved.awsRegion,
  };
  if (resolved.dynamoDbEndpoint !== undefined) {
    config.endpoint = resolved.dynamoDbEndpoint;
  }
  return config;
}

export function createDynamoDbClient(
  environment?: OrdersEnvironmentInput,
): DynamoDBClient {
  return new DynamoDBClient(buildDynamoDbClientConfig(environment));
}

export function createDynamoDbDocumentClient(
  source?: OrdersEnvironmentInput | DynamoDBClient,
): DynamoDBDocumentClient {
  const baseClient =
    source instanceof DynamoDBClient
      ? source
      : createDynamoDbClient(source);
  return DynamoDBDocumentClient.from(baseClient, DOCUMENT_CLIENT_OPTIONS);
}

export function createDynamoDocumentClient(
  source?: OrdersEnvironmentInput | DynamoDBClient,
): DynamoDBDocumentClient {
  return createDynamoDbDocumentClient(source);
}

export function createDynamoDbDocumentClientFrom(
  client: DynamoDBClient,
): DynamoDBDocumentClient {
  return DynamoDBDocumentClient.from(client, DOCUMENT_CLIENT_OPTIONS);
}

export const createOrdersDynamoDbClient = createDynamoDbClient;
export const createOrdersDynamoDbDocumentClient =
  createDynamoDbDocumentClient;
export const createDocumentClient = createDynamoDbDocumentClient;

/**
 * Cliente base de DynamoDB compartido por el adaptador de persistencia.
 * Se construye con la configuración por defecto del entorno de la aplicación.
 */
export const dynamoDbClient: DynamoDBClient = createDynamoDbClient();