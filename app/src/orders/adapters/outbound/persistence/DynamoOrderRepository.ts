// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import type {
  ListOrdersQuery,
  Order,
  OrderPage,
} from '../../../core/domain/models/Order';
import type { OrderRepository } from '../../../core/domain/ports/OrderRepository';

export type OrderPageQuery = ListOrdersQuery;

export class RepositoryUnavailableError extends Error {
  public readonly code = 'REPOSITORY_UNAVAILABLE';
  public readonly statusCode = 503;
  public readonly cause: unknown;

  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = 'RepositoryUnavailableError';
    this.cause = cause;
  }
}

function isConditionalCheckFailed(error: unknown): boolean {
  return (
    error instanceof ConditionalCheckFailedException ||
    (typeof error === 'object' &&
      error !== null &&
      (error as { name?: string }).name === 'ConditionalCheckFailedException')
  );
}

/**
 * Adaptador de persistencia del agregado sobre DynamoDB. Toda la forma de los
 * elementos queda encapsulada aquí: el núcleo solo conoce Order y sus puertos.
 */
export class DynamoOrderRepository implements OrderRepository {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly customerIndexName: string,
  ) {}

  async save(order: Order): Promise<void> {
    throw new Error('TODO(reto): save');
  }

  async findById(orderId: string): Promise<Order | null> {
    throw new Error('TODO(reto): findById');
  }

  async delete(orderId: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  async update(order: Order): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async queryPage(query: OrderPageQuery): Promise<OrderPage> {
    throw new Error('TODO(reto): queryPage');
  }

  async listByCustomer(query: ListOrdersQuery): Promise<OrderPage> {
    throw new Error('TODO(reto): listByCustomer');
  }

  private async run<T>(
    operation: string,
    action: () => Promise<T>,
    onConditionalFailure?: () => Error,
  ): Promise<T> {
    throw new Error('TODO(reto): run');
  }
}