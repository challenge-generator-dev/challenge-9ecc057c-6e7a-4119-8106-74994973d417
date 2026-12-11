import { Clock } from '../../../core/domain/ports/Clock';

export type ClockSource = () => Date;

const systemTimeSource: ClockSource = () => new Date();

/**
 * Adaptador de salida que implementa el puerto Clock con la hora del sistema.
 * Todas las marcas de tiempo de las órdenes se expresan como ISO 8601 en UTC,
 * de modo que el dominio no dependa de la zona horaria del proceso.
 */
export class SystemClock implements Clock {
  private readonly source: ClockSource;

  constructor(source: ClockSource = systemTimeSource) {
    this.source = source;
  }

  /**
   * Devuelve el instante actual en formato ISO 8601 UTC, apto para persistir
   * createdAt y updatedAt y para ordenar cronológicamente las consultas.
   */
  now(): string {
    return this.toIso(this.source());
  }

  /**
   * Alias explícito para los consumidores que prefieren nombrar el formato
   * del valor devuelto por el reloj.
   */
  nowIso(): string {
    return this.now();
  }

  /**
   * Entrega una copia del instante actual para cálculos que requieren
   * aritmética de fechas sin exponer el objeto interno de la fuente.
   */
  nowDate(): Date {
    return new Date(this.source().getTime());
  }

  /**
   * Expone el instante en milisegundos desde la época Unix, útil para
   * métricas, expiraciones y comparaciones rápidas.
   */
  epochMillis(): number {
    return this.source().getTime();
  }

  private toIso(value: Date): string {
    if (Number.isNaN(value.getTime())) {
      throw new RangeError('The clock source produced an invalid date');
    }
    return value.toISOString();
  }

  static system(): SystemClock {
    return new SystemClock();
  }
}