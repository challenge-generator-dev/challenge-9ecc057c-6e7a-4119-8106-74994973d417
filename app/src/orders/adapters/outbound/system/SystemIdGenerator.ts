import { randomUUID } from 'node:crypto';

import {
  IdGenerator,
  OrderIdGenerator,
  isUuidV4,
  validateGeneratedOrderId,
} from '../../../core/domain/ports/IdGenerator';

export type OrderIdFactory = () => string;

/**
 * Adaptador de salida que genera los identificadores de las órdenes con las
 * facilidades criptográficas del sistema. El núcleo solo conoce el puerto
 * IdGenerator, por lo que esta estrategia puede sustituirse en pruebas sin
 * tocar los casos de uso.
 */
export class SystemIdGenerator implements IdGenerator, OrderIdGenerator {
  private readonly factory: OrderIdFactory;

  constructor(factory: OrderIdFactory = randomUUID) {
    this.factory = factory;
  }

  /**
   * Produce un identificador nuevo y garantiza que el valor entregado al
   * agregado nunca sea vacío ni contenga espacios sobrantes.
   */
  generate(): string {
    const candidate = this.factory();
    return validateGeneratedOrderId(candidate);
  }

  /**
   * Genera un lote de identificadores para operaciones de siembra o pruebas.
   * La cantidad debe ser un entero no negativo; cada elemento se valida con
   * la misma regla que una generación individual.
   */
  generateMany(count: number): string[] {
    if (!Number.isInteger(count) || count < 0) {
      throw new RangeError('count must be a non-negative integer');
    }
    return Array.from({ length: count }, () => this.generate());
  }

  /**
   * Permite verificar si un identificador conserva el formato UUID v4 que
   * produce la estrategia por defecto del sistema.
   */
  isCanonicalUuid(orderId: string): boolean {
    return isUuidV4(orderId);
  }
}