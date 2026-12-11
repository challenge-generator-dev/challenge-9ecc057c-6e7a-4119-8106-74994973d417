/**
 * Puerto de salida para obtener el instante actual.
 *
 * Los casos de uso dependen de esta abstracción en lugar de leer directamente
 * el reloj del sistema. Así las pruebas pueden fijar una fecha determinista y
 * verificar createdAt y updatedAt sin esperar ni manipular temporizadores.
 */
export interface Clock {
  /**
   * Devuelve el instante actual como texto ISO 8601 en UTC.
   * El formato es el mismo que persiste el agregado y expone la API.
   */
  now(): string;
}

export type ClockPort = Clock;
export type ClockProvider = Clock;