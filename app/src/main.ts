import type { Server } from 'node:http';
import { startServer, stopServer } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

let shuttingDown = false;

function describeError(error: unknown): string {
  if (error instanceof Error) {
    const hint =
      error.name === 'CredentialsProviderError'
        ? ' Hint: define AWS_ACCESS_KEY_ID y AWS_SECRET_ACCESS_KEY (o un perfil AWS) en el entorno del servidor. Para desarrollo local sin AWS, usa DYNAMODB_ENDPOINT apuntando a DynamoDB Local.'
        : '';
    return `${error.stack ?? error.message}${hint}`;
  }

  return String(error);
}

function requestShutdown(server: Server, signal: NodeJS.Signals): void {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`Received ${signal}. Closing the HTTP server...`);

  const forcedShutdown = setTimeout(() => {
    console.error('The HTTP server did not close in time; forcing shutdown.');
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS);

  forcedShutdown.unref();

  void stopServer(server)
    .then(() => {
      clearTimeout(forcedShutdown);
      console.log('HTTP server closed successfully.');
    })
    .catch((error: unknown) => {
      clearTimeout(forcedShutdown);
      console.error(`The HTTP server could not be closed: ${describeError(error)}`);
      process.exitCode = 1;
    });
}

function registerSignalHandlers(server: Server): void {
  process.once('SIGINT', () => requestShutdown(server, 'SIGINT'));
  process.once('SIGTERM', () => requestShutdown(server, 'SIGTERM'));
}

async function bootstrap(): Promise<void> {
  try {
    const server = await startServer();
    registerSignalHandlers(server);
    console.log(`Orders API process ${process.pid} is ready to accept requests.`);
  } catch (error: unknown) {
    console.error(`Orders API failed to start: ${describeError(error)}`);
    process.exitCode = 1;
  }
}

void bootstrap();