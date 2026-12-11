// TODO(reto): archivo stubbeado; implementa los cuerpos.

/**
 * Descripción estructural de una tabla DynamoDB. Se define en el núcleo para
 * que la validación del contrato no dependa del SDK de AWS; el adaptador de
 * infraestructura puede pasar directamente la respuesta de DescribeTable.
 */
export interface TableKeySchemaElement {
  AttributeName?: string;
  KeyType?: 'HASH' | 'RANGE' | string;
}

export interface TableAttributeDefinition {
  AttributeName?: string;
  AttributeType?: 'S' | 'N' | 'B' | string;
}

export interface TableGlobalSecondaryIndexDescription {
  IndexName?: string;
  IndexStatus?: string;
  KeySchema?: TableKeySchemaElement[];
  Projection?: {
    ProjectionType?: 'ALL' | 'KEYS_ONLY' | 'INCLUDE' | string;
    NonKeyAttributes?: string[];
  };
}

export interface TableDescription {
  TableName?: string;
  TableStatus?: string;
  KeySchema?: TableKeySchemaElement[];
  AttributeDefinitions?: TableAttributeDefinition[];
  GlobalSecondaryIndexes?: TableGlobalSecondaryIndexDescription[];
  BillingModeSummary?: {
    BillingMode?: string;
  };
}

export interface TableIndexContract {
  indexName: string;
  partitionKey: string;
  sortKey: string;
  projectionType: 'ALL' | 'KEYS_ONLY' | 'INCLUDE';
}

export interface TableContract {
  tableName: string;
  partitionKey: string;
  sortKey: string | null;
  attributes: Record<string, string>;
  customerCreatedAtIndex: TableIndexContract;
  billingMode: 'PAY_PER_REQUEST' | 'PROVISIONED';
}

export class IncompatibleTableSchemaError extends Error {
  public readonly code = 'INCOMPATIBLE_TABLE_SCHEMA';
  public readonly statusCode = 500;
  public readonly tableName: string;
  public readonly differences: string[];

  constructor(tableName: string, differences: string[]) {
    super(
      `DynamoDB table ${tableName} is incompatible with the orders contract: ${differences.join('; ')}`,
    );
    this.name = 'IncompatibleTableSchemaError';
    this.tableName = tableName;
    this.differences = differences;
  }
}

export class TableNotReadyError extends Error {
  public readonly code = 'TABLE_NOT_READY';
  public readonly statusCode = 503;
  public readonly tableName?: string;
  public readonly status?: string;

  constructor(tableName?: string, status?: string) {
    super(
      `DynamoDB table ${tableName ?? '(unknown)'} is not ready (current status: ${status ?? 'unknown'})`,
    );
    this.name = 'TableNotReadyError';
    this.tableName = tableName;
    this.status = status;
  }
}

/**
 * Reglas de infraestructura expresadas como una especificación verificable.
 * El esquema requerido se deriva del contrato lógico y se compara contra la
 * descripción física sin ejecutar llamadas a AWS.
 */
export class OrdersTableSchema {
  expectedContract(): TableContract {
    throw new Error('TODO(reto): expectedContract');
  }

  assertCompatible(description: TableDescription): void {
    throw new Error('TODO(reto): assertCompatible');
  }

  assertReady(description: TableDescription): void {
    throw new Error('TODO(reto): assertReady');
  }
}