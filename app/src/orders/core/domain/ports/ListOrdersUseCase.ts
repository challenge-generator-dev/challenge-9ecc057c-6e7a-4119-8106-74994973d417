import type { ListOrdersQuery, OrderPage } from '../models/Order';

/**
 * Puerto de entrada para la consulta paginada de órdenes por cliente.
 *
 * Se mantiene separado de los casos de uso de escritura porque la lectura
 * tiene reglas propias de frontera: customerId obligatorio, tamaño de página
 * acotado y un cursor opaco que el núcleo valida antes de tocar persistencia.
 * El adaptador HTTP solo traduce la query string a este contrato y serializa
 * la página resultante.
 */
export interface ListOrdersUseCase {
  execute(input: ListOrdersQuery): Promise<OrderPage>;
}

export type ListOrdersPort = ListOrdersUseCase;
export type ListOrdersInputPort = ListOrdersUseCase;