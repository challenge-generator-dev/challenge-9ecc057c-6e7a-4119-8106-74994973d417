import { createServer, type Server } from 'node:http';
import { createApp } from './app';
import {
  createOrdersContainer,
  type OrdersContainer,
} from './orders/composition/ordersContainer';
import { OrderController } from './orders/adapters/inbound/http/OrderController';
import { OrderQueryController } from './orders/adapters/inbound/http/OrderQueryController';
import { OrderService } from './orders/core/services/OrderService';
import { ListOrders } from './orders/core/services/ListOrders';

const SKIP_VERIFICATION_VALUES = new Set(['1', 'true', 'yes']);

/**
 * Indica si la verificación de la tabla al arrancar está desactivada mediante
 * ORDERS_SKIP_TABLE_VERIFICATION. Por defecto la verificación está activa.
 */
export function isTableVerificationSkipped(
  source: NodeJS.ProcessEnv = process.env,
): boolean {
  const raw = source.ORDERS_SKIP_TABLE_VERIFICATION;
  if (raw === undefined) {
    return false;
  }

  return SKIP_VERIFICATION_VALUES.has(raw.trim().toLowerCase());
}

/**
 * Detecta el caso en que el SDK de AWS no encuentra credenciales en el entorno.
 * Es un problema de configuración del servidor, no de la tabla.
 */
function isMissingCredentialsError(error: unknown): boolean {
  return error instanceof Error && error.name === 'CredentialsProviderError';
}

/**
 * Verifica que la infraestructura requerida por el servicio esté disponible
 * antes de aceptar tráfico. Si la tabla no existe, no es compatible o aún no
 * está activa, el error se propaga y el arranque se aborta. Si el entorno no
 * tiene credenciales AWS, el arranque continúa con una advertencia explícita:
 * la tabla se volverá a consultar en cada operación y los fallos llegarán
 * como errores de infraestructura. Las credenciales se toman del entorno
 * (AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY o perfil), nunca de este archivo.
 */
export async function verifyInfrastructure(
  ordersContainer: OrdersContainer,
): Promise<void> {
  if (isTableVerificationSkipped()) {
    console.warn(
      'Table verification skipped by ORDERS_SKIP_TABLE_VERIFICATION; the table is not checked at boot.',
    );
    return;
  }

  try {
    await ordersContainer.tableVerifier.verify();
  } catch (error: unknown) {
    if (isMissingCredentialsError(error)) {
      console.warn(
        'No AWS credentials found in the server environment: the orders table could not be verified at boot. Define AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY or a profile, or set DYNAMODB_ENDPOINT for local DynamoDB.',
      );
      return;
    }

    throw error;
  }
}

/**
 * Construye los controladores HTTP a partir de los colaboradores del
 * contenedor. Los casos de uso se crean aquí para que el contenedor no
 * dependa de la capa de entrada.
 */
function buildControllers(ordersContainer: OrdersContainer): {
  orderController: OrderController;
  orderQueryController: OrderQueryController;
} {
  const orderService = new OrderService(
    ordersContainer.orderRepository,
    ordersContainer.idGenerator,
    ordersContainer.clock,
  );
  const listOrders = new ListOrders(ordersContainer.orderRepository);

  return {
    orderController: new OrderController(orderService),
    orderQueryController: new OrderQueryController(listOrders),
  };
}

function listen(server: Server, port: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const handleError = (error: Error): void => {
      server.off('listening', handleListening);
      reject(error);
    };
    const handleListening = (): void => {
      server.off('error', handleError);
      resolve();
    };

    server.once('error', handleError);
    server.once('listening', handleListening);
    server.listen(port);
  });
}

/**
 * Punto de arranque del servidor HTTP: carga la configuración del contenedor,
 * valida la infraestructura y publica la aplicación Express en el puerto
 * configurado.
 */
export async function startServer(): Promise<Server> {
  const ordersContainer = createOrdersContainer();
  const environment = ordersContainer.environment;

  await verifyInfrastructure(ordersContainer);

  const { orderController, orderQueryController } =
    buildControllers(ordersContainer);

  const application = createApp({
    orderController,
    orderQueryController,
  });

  const server = createServer(application);
  await listen(server, environment.port);

  console.log(`Orders API listening on port ${environment.port}`);
  return server;
}

/**
 * Cierra el servidor dejando de aceptar conexiones nuevas. Si el servidor ya
 * estaba detenido la promesa se resuelve de inmediato para que el apagado sea
 * idempotente.
 */
export function stopServer(server: Server): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!server.listening) {
      resolve();
      return;
    }

    server.close((error?: Error) => {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });

    server.closeIdleConnections?.();
  });
}

export default startServer;