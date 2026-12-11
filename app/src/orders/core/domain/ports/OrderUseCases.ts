import type {
  CreateOrderCommand,
  Order,
  OrderStatus,
  UpdateOrderCommand,
  UpdateOrderStatusCommand,
} from '../models/Order';

export type CreateOrderInput = CreateOrderCommand;
export type UpdateOrderInput = UpdateOrderCommand;
export type UpdateOrderStatusInput = UpdateOrderStatusCommand;

export interface CreateOrderUseCase {
  createOrder(command: CreateOrderCommand): Promise<Order>;
}

export interface GetOrderByIdUseCase {
  getOrderById(orderId: string): Promise<Order>;
}

export interface UpdateOrderUseCase {
  updateOrder(orderId: string, command: UpdateOrderCommand): Promise<Order>;
}

export interface DeleteOrderUseCase {
  deleteOrder(orderId: string): Promise<void>;
}

export interface UpdateOrderStatusUseCase {
  updateOrderStatus(
    orderId: string,
    command: UpdateOrderStatusCommand,
  ): Promise<Order>;
}

export interface UpdateOrderStatusCommandUseCase {
  updateStatus(orderId: string, status: OrderStatus): Promise<Order>;
}

/**
 * Puerto de entrada agregado para las operaciones de escritura y consulta
 * puntual. La consulta paginada se mantiene en su propio puerto porque tiene
 * reglas de cursor y proyección diferentes.
 */
export interface OrderUseCases
  extends CreateOrderUseCase,
    GetOrderByIdUseCase,
    UpdateOrderUseCase,
    DeleteOrderUseCase {}

export type OrderUseCasesPort = OrderUseCases;
export type CreateOrderPort = CreateOrderUseCase;
export type GetOrderByIdPort = GetOrderByIdUseCase;
export type GetOrderUseCase = GetOrderByIdUseCase;
export type UpdateOrderPort = UpdateOrderUseCase;
export type DeleteOrderPort = DeleteOrderUseCase;