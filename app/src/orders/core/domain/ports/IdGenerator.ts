import { InvalidOrderError } from '../errors/OrderErrors';

/**
 * Puerto para producir identificadores sin acoplar los casos de uso a UUID,
 * contadores o cualquier otra estrategia concreta.
 */
export interface IdGenerator {
  generate(): string;
}

export interface OrderIdGenerator extends IdGenerator {}

export type IdGeneratorPort = IdGenerator;

export const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUuidV4(value: string): boolean {
  return typeof value === 'string' && UUID_V4_PATTERN.test(value);
}

/**
 * Valida el resultado de un generador antes de que el identificador llegue al
 * agregado. Las implementaciones pueden usar UUID v4 u otra estrategia, pero
 * deben devolver siempre un texto no vacío.
 */
export function validateGeneratedOrderId(value: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidOrderError('The id generator returned an empty identifier', [
      'orderId must be a non-empty string',
    ]);
  }
  return value.trim();
}