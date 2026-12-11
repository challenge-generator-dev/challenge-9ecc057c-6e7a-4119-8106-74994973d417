import express, {
  type Express,
  type Request,
  type Response,
  Router,
} from 'express';
import { OrderController } from './orders/adapters/inbound/http/OrderController';
import { OrderQueryController } from './orders/adapters/inbound/http/OrderQueryController';
import { ordersContainer, type OrdersContainer } from './orders/composition/ordersContainer';
import { ListOrders } from './orders/core/services/ListOrders';
import { OrderService } from './orders/core/services/OrderService';
import { errorHandler } from './shared/http/errorHandler';

/**
 * Dependencias HTTP que la aplicación necesita para registrar sus rutas.
 * Los tests pueden sustituir cualquiera de los dos controladores por un doble.
 */
export interface OrdersHttpDependencies {
  readonly orderController: Pick<OrderController, 'registerRoutes'>;
  readonly orderQueryController: Pick<OrderQueryController, 'registerRoutes'>;
}

interface HealthResponse {
  status: string;
}

// Construye los controladores a partir del contenedor de composición.
// El contenedor expone repositorio, generador de IDs y reloj; los casos de uso
// y los controladores se ensamblan aquí, en la raíz de la aplicación.
function buildHttpDependencies(container: OrdersContainer): OrdersHttpDependencies {
  const orderService = new OrderService(
    container.orderRepository,
    container.idGenerator,
    container.clock,
  );
  const listOrders = new ListOrders(container.orderRepository);

  return {
    orderController: new OrderController(orderService),
    orderQueryController: new OrderQueryController(listOrders),
  };
}

function healthHandler(_request: Request, response: Response): void {
  const body: HealthResponse = { status: 'ok' };
  response.status(200).json(body);
}

function routeNotFoundHandler(request: Request, response: Response): void {
  response.status(404).json({
    code: 'ROUTE_NOT_FOUND',
    message: `No route matches ${request.method} ${request.originalUrl}`,
  });
}

/**
 * Construye la aplicación sin abrir puertos. Los tests pueden suministrar
 * dobles de los controladores y ejecutar peticiones HTTP en memoria.
 */
export function createApp(
  dependencies?: OrdersHttpDependencies,
): Express {
  const httpDependencies =
    dependencies ?? buildHttpDependencies(ordersContainer());

  const app = express();
  const ordersRouter = Router();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb', strict: true }));

  app.get('/health', healthHandler);

  httpDependencies.orderQueryController.registerRoutes(ordersRouter);
  httpDependencies.orderController.registerRoutes(ordersRouter);
  app.use(ordersRouter);

  app.use(routeNotFoundHandler);
  app.use(errorHandler);

  return app;
}

export const createOrdersApplication = createApp;
export const app: Express = createApp();

export default app;