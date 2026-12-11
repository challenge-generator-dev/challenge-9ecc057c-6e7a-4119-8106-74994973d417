import {
  DescribeTableCommand,
  ResourceNotFoundException,
  type TableDescription as AwsTableDescription,
} from '@aws-sdk/client-dynamodb';

import {
  OrdersTableSchema,
  TableNotReadyError,
  type TableDescription,
} from '../../../core/domain/schema/OrdersTableSchema';
import { dynamoDbClient } from '../config/dynamoDbClient';

/**
 * Resumen de la verificación. Los indicadores solo llegan en verdadero cuando
 * la descripción real superó tanto el contrato de claves e índices como la
 * comprobación de disponibilidad.
 */
export interface OrdersTableVerificationResult {
  readonly tableName: string;
  readonly tableStatus: string;
  readonly indexNames: string[];
  readonly compatible: boolean;
  readonly ready: boolean;
}

/**
 * Adaptador de infraestructura que consulta los metadatos de DynamoDB y los
 * entrega al esquema de dominio. La comparación y la decisión de disponibilidad
 * pertenecen a OrdersTableSchema; aquí solo se obtiene la descripción, se
 * normaliza y se consume la pieza de dominio.
 */
export class DynamoOrdersTableVerifier {
  private readonly tableSchema = new OrdersTableSchema();

  constructor(
    private readonly client: typeof dynamoDbClient = dynamoDbClient,
    private readonly configuredTableName?: string,
  ) {}

  async verify(): Promise<OrdersTableVerificationResult> {
    const tableName = this.resolveTableName();
    const description = await this.describeTable(tableName);

    this.tableSchema.assertCompatible(description);
    this.tableSchema.assertReady(description);

    return {
      tableName,
      tableStatus: description.TableStatus ?? 'UNKNOWN',
      indexNames: (description.GlobalSecondaryIndexes ?? [])
        .map((index) => index.IndexName)
        .filter((name): name is string => typeof name === 'string'),
      compatible: true,
      ready: true,
    };
  }

  /**
   * Alias de verify() para el arranque: lanza si la tabla no existe, no es
   * compatible o todavía no está activa.
   */
  async assertReady(): Promise<void> {
    await this.verify();
  }

  private resolveTableName(): string {
    const configured = this.configuredTableName ?? process.env.ORDERS_TABLE_NAME;
    if (typeof configured === 'string' && configured.trim().length > 0) {
      return configured.trim();
    }
    return this.tableSchema.expectedContract().tableName;
  }

  private async describeTable(tableName: string): Promise<TableDescription> {
    let table: AwsTableDescription | undefined;

    try {
      const output = await this.client.send(
        new DescribeTableCommand({ TableName: tableName }),
      );
      table = output.Table;
    } catch (error) {
      if (this.isTableNotFound(error)) {
        throw new TableNotReadyError(tableName, 'NOT_FOUND');
      }
      throw error;
    }

    if (!table) {
      throw new TableNotReadyError(tableName, 'NOT_FOUND');
    }

    return this.toContractDescription(table);
  }

  private isTableNotFound(error: unknown): boolean {
    if (error instanceof ResourceNotFoundException) {
      return true;
    }
    return (
      typeof error === 'object' &&
      error !== null &&
      (error as { name?: unknown }).name === 'ResourceNotFoundException'
    );
  }

  /**
   * Reduce la respuesta del SDK a la forma estructural que entiende el
   * contrato de dominio, evitando filtrar tipos de AWS hacia el núcleo.
   */
  private toContractDescription(
    table: AwsTableDescription,
  ): TableDescription {
    return {
      TableName: table.TableName,
      TableStatus: table.TableStatus,
      KeySchema: table.KeySchema?.map((key) => ({
        AttributeName: key.AttributeName,
        KeyType: key.KeyType,
      })),
      AttributeDefinitions: table.AttributeDefinitions?.map((attribute) => ({
        AttributeName: attribute.AttributeName,
        AttributeType: attribute.AttributeType,
      })),
      GlobalSecondaryIndexes: table.GlobalSecondaryIndexes?.map((index) => ({
        IndexName: index.IndexName,
        IndexStatus: index.IndexStatus,
        KeySchema: index.KeySchema?.map((key) => ({
          AttributeName: key.AttributeName,
          KeyType: key.KeyType,
        })),
        Projection: index.Projection
          ? {
              ProjectionType: index.Projection.ProjectionType as
                | 'ALL'
                | 'KEYS_ONLY'
                | 'INCLUDE'
                | undefined,
              NonKeyAttributes: index.Projection.NonKeyAttributes,
            }
          : undefined,
      })),
      BillingModeSummary: table.BillingModeSummary
        ? { BillingMode: table.BillingModeSummary.BillingMode }
        : undefined,
    };
  }
}