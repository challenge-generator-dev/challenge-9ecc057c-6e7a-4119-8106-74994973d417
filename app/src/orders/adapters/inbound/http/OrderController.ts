// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response, Router } from 'express';
import {
  OrderDomainError,
  OrderNotFoundError,
} from '../../../core/domain/errors/OrderErrors';
import {
  CreateOrderCommand,
  Order,
  OrderItemInput,
  OrderResponse,
  UpdateOrderCommand,
} from '../../../core/domain/models/Order';
import { OrderUseCases } from '../../../core/domain/ports/OrderUseCases';
import { ValidationError } from '../../../core/services/OrderService';

export type HttpRequest = Request;
export type HttpResponse = Response;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requireText(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new ValidationError(`${field} is required`, [
      `${field} must be a non-empty string`,
    ]);
  }
  return value.trim();
}

function parseItems(value: unknown): OrderItemInput[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new ValidationError('The order must contain at least one item', [
      'items must be a non-empty array',
    ]);
  }

  const details: string[] = [];
  const items = value.map((rawItem, index) => {
    if (!isRecord(rawItem)) {
      details.push(`items[${index}] must be an object`);
      return { productId: '', quantity: 0, unitPrice: 0 };
    }

    const productId =
      typeof rawItem.productId === 'string' ? rawItem.productId.trim() : '';
    if (productId.length === 0) {
      details.push(`items[${index}].productId must be a non-empty string`);
    }

    const quantity = rawItem.quantity;
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity <= 0) {
      details.push(`items[${index}].quantity must be a positive integer`);
    }

    const unitPrice = rawItem.unitPrice;
    if (
      typeof unitPrice !== 'number' ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 0
    ) {
      details.push(`items[${index}].unitPrice must be a non-negative number`);
    }

    return {
      productId,
      quantity: typeof quantity === 'number' ? quantity : 0,
      unitPrice: typeof unitPrice === 'number' ? unitPrice : 0,
    };
  });

  if (details.length > 0) {
    throw new ValidationError('The order items are invalid', details);
  }
  return items;
}

function parseCreateCommand(body: unknown): CreateOrderCommand {
  if (!isRecord(body)) {
    throw new ValidationError('Request body must be a JSON object');
  }
  return {
    customerId: requireText(body.customerId, 'customerId'),
    items: parseItems(body.items),
  };
}

function parseUpdateCommand(body: unknown): UpdateOrderCommand {
  if (!isRecord(body)) {
    throw new ValidationError('Request body must be a JSON object');
  }

  const command: UpdateOrderCommand = {};
  if (body.status !== undefined) {
    command.status = requireText(body.status, 'status');
  }
  if (body.items !== undefined) {
    command.items = parseItems(body.items);
  }
  if (command.status === undefined && command.items === undefined) {
    throw new ValidationError('At least one field must be provided', [
      'status or items are required',
    ]);
  }
  return command;
}

function toOrderResponse(order: Order): OrderResponse {
  return {
    orderId: order.orderId,
    customerId: order.customerId,
    status: order.status,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
    total: order.total,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

/**
 * Adaptador HTTP de entrada. Valida la forma de la petición, delega en los
 * casos de uso y traduce los errores tipados a respuestas HTTP estables.
 */
export class OrderController {
  constructor(private readonly useCases: OrderUseCases) {}

  registerRoutes(router: Router): void {
    router.post('/orders', (req, res) => {
      throw new Error('TODO(reto): post');
    });
    router.get('/orders/:orderId', (req, res) => {
      throw new Error('TODO(reto): get');
    });
    router.patch('/orders/:orderId', (req, res) => {
      throw new Error('TODO(reto): patch');
    });
    router.put('/orders/:orderId', (req, res) => {
      throw new Error('TODO(reto): put');
    });
    router.delete('/orders/:orderId', (req, res) => {
      throw new Error('TODO(reto): delete');
    });
  }

  async create(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async getById(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async update(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async remove(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): remove');
  }

  private handleError(res: HttpResponse, error: unknown): void {
    throw new Error('TODO(reto): handleError');
  }
}