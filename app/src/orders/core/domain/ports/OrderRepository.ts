import type {
  ListOrdersQuery,
  Order,
  OrderPage,
} from '../models/Order';

export interface OrderReader {
  findById(orderId: string): Promise<Order | null>;
}

export interface OrderWriter {
  save(order: Order): Promise<void>;
  delete(orderId: string): Promise<void>;
}

export interface OrderLister {
  listByCustomer(query: ListOrdersQuery): Promise<OrderPage>;
}

/**
 * Puerto de persistencia del agregado. La implementación concreta decide si
 * utiliza DynamoDB, otro almacén o un doble en memoria, sin exponer detalles
 * de infraestructura al núcleo de la aplicación.
 */
export interface OrderRepository extends OrderReader, OrderWriter, OrderLister {}

export type OrdersRepository = OrderRepository;
export type OrderRepositoryPort = OrderRepository;

export interface OrderRepositoryResultPage {
  orders: Order[];
  nextCursor?: string;
}

export type ListOrdersRepository = OrderLister;
export type SaveOrderRepository = OrderWriter;
export type FindOrderRepository = OrderReader;