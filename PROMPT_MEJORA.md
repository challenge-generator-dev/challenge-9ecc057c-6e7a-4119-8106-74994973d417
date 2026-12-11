# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `app/src/orders/core/domain/schema/OrdersTableSchema.ts` — La pieza p1 (Modelado de claves DynamoDB y validación de contratos de infraestructura, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/orders/core/services/OrderService.ts` — La pieza p2 (Casos de uso CRUD, validación de comandos y coordinación mediante puertos, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/orders/adapters/outbound/persistence/DynamoOrderRepository.ts` — La pieza p3 (Adaptación de persistencia DynamoDB, mapeo de registros y traducción de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/orders/adapters/inbound/http/OrderController.ts` — La pieza p4 (Diseño de endpoints Express, validación HTTP y mapeo de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/orders/core/services/ListOrders.ts` — La pieza p5 (Consultas paginadas, validación de cursores y optimización de lecturas, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `app/src/orders/adapters/inbound/http/OrderQueryController.ts` — La pieza p6 (Exposición HTTP de consultas paginadas y tratamiento de errores de borde, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | `app/` | practice, chapter | server | Node | Express, DynamoDB |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=modules/orders_table init -backend=false && terraform validate && terraform -chdir=modules/orders_table validate` — componente `infra` (support).
3. `cd app && npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders/{orderId}`
  - `GET /orders`
  - `PATCH /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`
  - `GET /health`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `app/src/acceptance/f1.test.ts`
- `app/src/acceptance/f2.test.ts`
- `app/src/acceptance/f3.test.ts`

## Como saber que terminaste

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders_table init -backend=false && terraform validate && terraform -chdir=modules/orders_table validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB expuesto por una API REST

### Misión / candidato
Persistir y consultar ordenes

### Reto
- Tema: CRUD de ordenes sobre DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de ordenes en DynamoDB
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración del entorno y creación de la tabla DynamoDB — objetivo: Configurar el entorno de desarrollo y crear la tabla DynamoDB para almacenar los órdenes. — entregable (NO resolver): Tabla de órdenes activa mediante la infraestructura de apoyo y un contrato ejecutable en app que valida su esquema antes de utilizarla.
- Fase 2: Implementación de la API REST para operaciones CRUD — objetivo: Implementar la API REST que expone las operaciones CRUD sobre la tabla DynamoDB. — entregable (NO resolver): API REST implementada con endpoints para operaciones CRUD sobre la tabla DynamoDB.
- Fase 3: Pruebas y optimización de la API REST — objetivo: Realizar pruebas unitarias y de integración de la API REST y optimizar su rendimiento. — entregable (NO resolver): Endpoint GET /orders paginado, respaldado por una consulta DynamoDB acotada y una suite que cubre CRUD, cursores, límites y fallos de infraestructura.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: app/package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "tsx": "4.23.15"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  },
  "terraform": {
    "managedResources": [
      "aws_dynamodb_table"
    ]
  }
}

// === ARCHIVO: app/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: app/src/orders/core/domain/models/Order.ts ===
import { InvalidOrderError } from '../errors/OrderErrors';

/**
 * Estados habituales del ciclo de vida de un pedido. El tipo permanece abierto
 * para que los adaptadores puedan incorporar estados propios sin romper el
 * contrato de persistencia.
 */
export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  PAID: 'PAID',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  CANCELED: 'CANCELED',
  REFUNDED: 'REFUNDED',
} as const;

export type KnownOrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
export type OrderStatus = string;

export const DEFAULT_ORDER_STATUS: OrderStatus = OrderStatus.PENDING;
export const ORDER_STATUSES: readonly string[] = Object.values(OrderStatus);

/** Línea de pedido expuesta por la API y almacenada dentro del agregado. */
export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export type OrderItemInput = OrderItem;

export interface CreateOrderCommand {
  customerId: string;
  items: OrderItemInput[];
}

export interface UpdateOrderCommand {
  status?: OrderStatus;
  items?: OrderItemInput[];
}

export interface UpdateOrderStatusCommand {
  status: OrderStatus;
}

export interface ListOrdersQuery {
  customerId: string;
  limit?: number;
  cursor?: string;
}

export interface OrderPage {
  orders: Order[];
  nextCursor?: string;
}

export interface OrderProps {
  orderId: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItemInput[];
  total?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateOrderParams {
  orderId: string;
  customerId: string;
  items: OrderItemInput[];
  createdAt: string;
  status?: OrderStatus;
  updatedAt?: string;
}

export interface OrderSnapshot {
  orderId: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  createdAt: string;
  updatedAt: string;
}

export type OrderResponse = OrderSnapshot;
export type CreateOrderRequest = CreateOrderCommand;
export type UpdateOrderRequest = UpdateOrderCommand;
export type ListOrdersInput = ListOrdersQuery;
export type ListOrdersResult = OrderPage;

export interface OrderPageResponse {
  orders: OrderResponse[];
  nextCursor?: string;
}

function requireText(value: string, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidOrderError(`The field ${field} is required`, [
      `${field} must be a non-empty string`,
    ]);
  }
  return value.trim();
}

function normalizeStatus(status: OrderStatus): OrderStatus {
  if (typeof status !== 'string' || status.trim().length === 0) {
    throw new InvalidOrderError('The order status is required', [
      'status must be a non-empty string',
    ]);
  }
  return status.trim().toUpperCase();
}

function normalizeTimestamp(value: string, field: string): string {
  if (
    typeof value !== 'string' ||
    value.trim().length === 0 ||
    Number.isNaN(Date.parse(value))
  ) {
    throw new InvalidOrderError(`The field ${field} is not a valid date`, [
      `${field} must be an ISO 8601 compatible date`,
    ]);
  }
  return value;
}

function normalizeItems(items: readonly OrderItemInput[]): OrderItem[] {
  if (!Array.isArray(items) || items.length === 0) {
    throw new InvalidOrderError('An order must contain at least one item', [
      'items must be a non-empty array',
    ]);
  }

  return items.map((item, index) => {
    if (!item || typeof item.productId !== 'string' || item.productId.trim().length === 0) {
      throw new InvalidOrderError(`The item at position ${index} has no product`, [
        `items[${index}].productId must be a non-empty string`,
      ]);
    }
    if (!Number.isSafeInteger(item.quantity) || item.quantity <= 0) {
      throw new InvalidOrderError(`The quantity for ${item.productId} is invalid`, [
        `items[${index}].quantity must be a positive integer`,
      ]);
    }
    if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
      throw new InvalidOrderError(`The unit price for ${item.productId} is invalid`, [
        `items[${index}].unitPrice must be a finite number greater than or equal to zero`,
      ]);
    }

    return {
      productId: item.productId.trim(),
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    };
  });
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateOrderTotal(items: readonly OrderItemInput[]): number {
  const total = items.reduce(
    (accumulator, item) => accumulator + item.quantity * item.unitPrice,
    0,
  );
  return roundMoney(total);
}

/**
 * Agregado que protege las invariantes de un pedido. Expone la reconstrucción
 * desde persistencia y la proyección a primitivos; las operaciones de negocio
 * sobre el pedido viven en los servicios del núcleo.
 */
export class Order {
  public readonly orderId: string;
  public readonly customerId: string;
  public status: OrderStatus;
  public items: OrderItem[];
  public total: number;
  public readonly createdAt: string;
  public updatedAt: string;

  constructor(props: OrderProps) {
    this.orderId = requireText(props.orderId, 'orderId');
    this.customerId = requireText(props.customerId, 'customerId');
    this.status = normalizeStatus(props.status);
    this.items = normalizeItems(props.items);
    this.total = calculateOrderTotal(this.items);
    this.createdAt = normalizeTimestamp(props.createdAt, 'createdAt');
    this.updatedAt = normalizeTimestamp(props.updatedAt ?? props.createdAt, 'updatedAt');
  }

  static rehydrate(props: OrderProps): Order {
    return new Order(props);
  }

  static fromPrimitives(props: OrderProps): Order {
    return new Order(props);
  }

  static fromSnapshot(snapshot: OrderSnapshot): Order {
    return new Order(snapshot);
  }

  static calculateTotal(items: readonly OrderItemInput[]): number {
    return calculateOrderTotal(items);
  }

  get id(): string {
    return this.orderId;
  }

  replaceItems(items: OrderItemInput[], updatedAt: string): Order {
    this.items = normalizeItems(items);
    this.total = calculateOrderTotal(this.items);
    this.updatedAt = normalizeTimestamp(updatedAt, 'updatedAt');
    return this;
  }

  hasStatus(status: OrderStatus): boolean {
    return this.status === normalizeStatus(status);
  }

  toPrimitives(): OrderSnapshot {
    return {
      orderId: this.orderId,
      customerId: this.customerId,
      status: this.status,
      items: this.items.map((item) => ({ ...item })),
      total: this.total,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  toJSON(): OrderSnapshot {
    return this.toPrimitives();
  }
}

// === ARCHIVO: app/src/orders/core/domain/errors/OrderErrors.ts ===
export interface OrderErrorResponse {
  code: string;
  message: string;
  details?: string[];
}

/**
 * Raíz de los errores de negocio. Los adaptadores HTTP solo necesitan conocer
 * el código, el estado y el mensaje para construir una respuesta segura.
 */
export abstract class OrderDomainError extends Error {
  public abstract readonly code: string;
  public abstract readonly statusCode: number;
  public readonly details: string[];

  protected constructor(message: string, details: string[] = []) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = new.target.name;
    this.details = [...details];
  }

  toResponse(): OrderErrorResponse {
    const response: OrderErrorResponse = {
      code: this.code,
      message: this.message,
    };
    if (this.details.length > 0) {
      response.details = [...this.details];
    }
    return response;
  }
}

export class OrderNotFoundError extends OrderDomainError {
  public readonly code: string = 'ORDER_NOT_FOUND';
  public readonly statusCode: number = 404;
  public readonly orderId?: string;

  constructor(orderId?: string) {
    super(
      orderId
        ? `Order ${orderId} was not found`
        : 'The requested order was not found',
    );
    this.orderId = orderId;
  }
}

export class InvalidOrderError extends OrderDomainError {
  public readonly code: string = 'INVALID_ORDER_DATA';
  public readonly statusCode: number = 400;

  constructor(message: string, details: string[] = []) {
    super(message, details);
  }
}

export class OrderConflictError extends OrderDomainError {
  public readonly code: string = 'ORDER_CONFLICT';
  public readonly statusCode: number = 409;

  constructor(message: string, details: string[] = []) {
    super(message, details);
  }
}

export class OrderAlreadyExistsError extends OrderConflictError {
  public readonly code: string = 'ORDER_ALREADY_EXISTS';
  public readonly orderId: string;

  constructor(orderId: string) {
    super(`Order ${orderId} already exists`, [
      'Use a different identifier or update the existing order',
    ]);
    this.orderId = orderId;
  }
}

export class InvalidOrderStatusTransitionError extends OrderConflictError {
  public readonly code: string = 'INVALID_ORDER_STATUS_TRANSITION';
  public readonly currentStatus: string;
  public readonly requestedStatus: string;

  constructor(currentStatus: string, requestedStatus: string) {
    super(`Cannot change an order from ${currentStatus} to ${requestedStatus}`, [
      `currentStatus: ${currentStatus}`,
      `requestedStatus: ${requestedStatus}`,
    ]);
    this.currentStatus = currentStatus;
    this.requestedStatus = requestedStatus;
  }
}

export class OrderPersistenceError extends OrderDomainError {
  public readonly code: string = 'ORDER_PERSISTENCE_ERROR';
  public readonly statusCode: number = 500;
  public readonly originalError?: unknown;

  constructor(message = 'The order could not be persisted', originalError?: unknown) {
    super(message);
    this.originalError = originalError;
  }
}

export function isOrderDomainError(error: unknown): error is OrderDomainError {
  return error instanceof OrderDomainError;
}

export function isOrderNotFoundError(error: unknown): error is OrderNotFoundError {
  return error instanceof OrderNotFoundError;
}

export function isInvalidOrderError(error: unknown): error is InvalidOrderError {
  return error instanceof InvalidOrderError;
}

export function isOrderConflictError(error: unknown): error is OrderConflictError {
  return error instanceof OrderConflictError;
}

export {
  InvalidOrderError as InvalidOrderDataError,
  InvalidOrderError as ValidationError,
  OrderNotFoundError as OrderDoesNotExistError,
};

// === ARCHIVO: app/src/orders/core/domain/schema/OrdersTableContract.ts ===
import { InvalidOrderError } from '../errors/OrderErrors';

export interface OrdersTableIndexContract {
  readonly indexName: string;
  readonly partitionKey: string;
  readonly sortKey: string;
  readonly projectionType: 'ALL' | 'KEYS_ONLY' | 'INCLUDE';
}

export interface OrdersTableContractDefinition {
  readonly tableName: string;
  readonly partitionKey: string;
  readonly sortKey: string | null;
  readonly attributes: Readonly<Record<string, string>>;
  readonly customerCreatedAtIndex: OrdersTableIndexContract;
  readonly billingMode: 'PAY_PER_REQUEST' | 'PROVISIONED';
}

export const ORDERS_TABLE_NAME = 'orders';
export const ORDERS_GSI_NAME = 'customerId-createdAt-index';

export const ORDER_ID_ATTRIBUTE = 'orderId';
export const CUSTOMER_ID_ATTRIBUTE = 'customerId';
export const CREATED_AT_ATTRIBUTE = 'createdAt';

export const ORDERS_CUSTOMER_CREATED_AT_INDEX = {
  indexName: ORDERS_GSI_NAME,
  partitionKey: CUSTOMER_ID_ATTRIBUTE,
  sortKey: CREATED_AT_ATTRIBUTE,
  projectionType: 'ALL',
} as const;

/**
 * Contrato lógico de almacenamiento. Los adaptadores pueden cambiar el nombre
 * físico de la tabla o del índice mediante configuración, pero no sus claves.
 */
export const ORDERS_TABLE_CONTRACT = {
  tableName: ORDERS_TABLE_NAME,
  partitionKey: ORDER_ID_ATTRIBUTE,
  sortKey: null,
  attributes: {
    orderId: ORDER_ID_ATTRIBUTE,
    customerId: CUSTOMER_ID_ATTRIBUTE,
    createdAt: CREATED_AT_ATTRIBUTE,
    status: 'status',
    items: 'items',
    total: 'total',
    updatedAt: 'updatedAt',
  },
  customerCreatedAtIndex: ORDERS_CUSTOMER_CREATED_AT_INDEX,
  indexes: {
    customerCreatedAt: ORDERS_CUSTOMER_CREATED_AT_INDEX,
  },
  globalSecondaryIndexes: {
    customerCreatedAt: ORDERS_CUSTOMER_CREATED_AT_INDEX,
  },
  billingMode: 'PAY_PER_REQUEST',
  consistentRead: false,
} as const;

export type OrdersTableContract = typeof ORDERS_TABLE_CONTRACT;
export type OrderTableContract = OrdersTableContract;

export const ORDER_TABLE_CONTRACT = ORDERS_TABLE_CONTRACT;
export const ordersTableContract = ORDERS_TABLE_CONTRACT;
export const ORDER_TABLE_NAME = ORDERS_TABLE_NAME;
export const ORDER_GSI_NAME = ORDERS_GSI_NAME;
export const CUSTOMER_CREATED_AT_INDEX_NAME = ORDERS_GSI_NAME;

export const ORDERS_TABLE_KEY_SCHEMA = [
  { AttributeName: ORDER_ID_ATTRIBUTE, KeyType: 'HASH' },
] as const;

export const ORDERS_TABLE_ATTRIBUTE_DEFINITIONS = [
  { AttributeName: ORDER_ID_ATTRIBUTE, AttributeType: 'S' },
  { AttributeName: CUSTOMER_ID_ATTRIBUTE, AttributeType: 'S' },
  { AttributeName: CREATED_AT_ATTRIBUTE, AttributeType: 'S' },
] as const;

export const ORDERS_TABLE_GLOBAL_SECONDARY_INDEXES = [
  {
    IndexName: ORDERS_CUSTOMER_CREATED_AT_INDEX.indexName,
    KeySchema: [
      { AttributeName: CUSTOMER_ID_ATTRIBUTE, KeyType: 'HASH' },
      { AttributeName: CREATED_AT_ATTRIBUTE, KeyType: 'RANGE' },
    ],
    Projection: { ProjectionType: 'ALL' },
  },
] as const;

export interface OrdersTableDefinition {
  TableName: string;
  BillingMode: 'PAY_PER_REQUEST';
  KeySchema: typeof ORDERS_TABLE_KEY_SCHEMA;
  AttributeDefinitions: typeof ORDERS_TABLE_ATTRIBUTE_DEFINITIONS;
  GlobalSecondaryIndexes: typeof ORDERS_TABLE_GLOBAL_SECONDARY_INDEXES;
}

export function buildOrdersTableDefinition(
  tableName: string = ORDERS_TABLE_NAME,
): OrdersTableDefinition {
  return {
    TableName: tableName,
    BillingMode: 'PAY_PER_REQUEST',
    KeySchema: ORDERS_TABLE_KEY_SCHEMA,
    AttributeDefinitions: ORDERS_TABLE_ATTRIBUTE_DEFINITIONS,
    GlobalSecondaryIndexes: ORDERS_TABLE_GLOBAL_SECONDARY_INDEXES,
  };
}

export interface OrdersCursor {
  orderId?: string;
  customerId?: string;
  createdAt?: string;
  [key: string]: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * El cursor es opaco para el cliente. Codifica la última clave evaluada por
 * DynamoDB y evita filtrar nombres internos de atributos en la API.
 */
export function encodeOrdersCursor(lastEvaluatedKey: Record<string, unknown>): string {
  if (!isRecord(lastEvaluatedKey) || Object.keys(lastEvaluatedKey).length === 0) {
    throw new InvalidOrderError('Cannot encode an empty pagination cursor');
  }
  return Buffer.from(JSON.stringify(lastEvaluatedKey), 'utf8').toString('base64url');
}

export function decodeOrdersCursor(cursor: string): Record<string, unknown> {
  if (typeof cursor !== 'string' || cursor.trim().length === 0) {
    throw new InvalidOrderError('The pagination cursor is invalid', [
      'cursor must be a non-empty base64url string',
    ]);
  }

  try {
    const serialized = Buffer.from(cursor, 'base64url').toString('utf8');
    const parsed: unknown = JSON.parse(serialized);
    if (!isRecord(parsed) || Object.keys(parsed).length === 0) {
      throw new Error('The cursor does not contain a key');
    }
    return parsed;
  } catch {
    throw new InvalidOrderError('The pagination cursor is invalid', [
      'cursor must contain a valid encoded key',
    ]);
  }
}

export const encodeCursor = encodeOrdersCursor;
export const decodeCursor = decodeOrdersCursor;

// === ARCHIVO: app/src/orders/core/domain/ports/OrderUseCases.ts ===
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

// === ARCHIVO: app/src/orders/core/domain/ports/OrderRepository.ts ===
import type {
  ListOrdersQuery,
  Order,
  OrderPage,
} from '../models/Order';

export interface OrderReader {
  findById(orderId: string): Promise<Order | null>;
}

export interface OrderWriter {
  save(order: Order): Promise<void>;
  delete(orderId: string): Promise<void>;
}

export interface OrderLister {
  listByCustomer(query: ListOrdersQuery): Promise<OrderPage>;
}

/**
 * Puerto de persistencia del agregado. La implementación concreta decide si
 * utiliza DynamoDB, otro almacén o un doble en memoria, sin exponer detalles
 * de infraestructura al núcleo de la aplicación.
 */
export interface OrderRepository extends OrderReader, OrderWriter, OrderLister {}

export type OrdersRepository = OrderRepository;
export type OrderRepositoryPort = OrderRepository;

export interface OrderRepositoryResultPage {
  orders: Order[];
  nextCursor?: string;
}

export type ListOrdersRepository = OrderLister;
export type SaveOrderRepository = OrderWriter;
export type FindOrderRepository = OrderReader;

// === ARCHIVO: app/src/orders/core/domain/ports/IdGenerator.ts ===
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

// === ARCHIVO: app/src/orders/core/domain/schema/OrdersTableSchema.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.

/**
 * Descripción estructural de una tabla DynamoDB. Se define en el núcleo para
 * que la validación del contrato no dependa del SDK de AWS; el adaptador de
 * infraestructura puede pasar directamente la respuesta de DescribeTable.
 */
export interface TableKeySchemaElement {
  AttributeName?: string;
  KeyType?: 'HASH' | 'RANGE' | string;
}

export interface TableAttributeDefinition {
  AttributeName?: string;
  AttributeType?: 'S' | 'N' | 'B' | string;
}

export interface TableGlobalSecondaryIndexDescription {
  IndexName?: string;
  IndexStatus?: string;
  KeySchema?: TableKeySchemaElement[];
  Projection?: {
    ProjectionType?: 'ALL' | 'KEYS_ONLY' | 'INCLUDE' | string;
    NonKeyAttributes?: string[];
  };
}

export interface TableDescription {
  TableName?: string;
  TableStatus?: string;
  KeySchema?: TableKeySchemaElement[];
  AttributeDefinitions?: TableAttributeDefinition[];
  GlobalSecondaryIndexes?: TableGlobalSecondaryIndexDescription[];
  BillingModeSummary?: {
    BillingMode?: string;
  };
}

export interface TableIndexContract {
  indexName: string;
  partitionKey: string;
  sortKey: string;
  projectionType: 'ALL' | 'KEYS_ONLY' | 'INCLUDE';
}

export interface TableContract {
  tableName: string;
  partitionKey: string;
  sortKey: string | null;
  attributes: Record<string, string>;
  customerCreatedAtIndex: TableIndexContract;
  billingMode: 'PAY_PER_REQUEST' | 'PROVISIONED';
}

export class IncompatibleTableSchemaError extends Error {
  public readonly code = 'INCOMPATIBLE_TABLE_SCHEMA';
  public readonly statusCode = 500;
  public readonly tableName: string;
  public readonly differences: string[];

  constructor(tableName: string, differences: string[]) {
    super(
      `DynamoDB table ${tableName} is incompatible with the orders contract: ${differences.join('; ')}`,
    );
    this.name = 'IncompatibleTableSchemaError';
    this.tableName = tableName;
    this.differences = differences;
  }
}

export class TableNotReadyError extends Error {
  public readonly code = 'TABLE_NOT_READY';
  public readonly statusCode = 503;
  public readonly tableName?: string;
  public readonly status?: string;

  constructor(tableName?: string, status?: string) {
    super(
      `DynamoDB table ${tableName ?? '(unknown)'} is not ready (current status: ${status ?? 'unknown'})`,
    );
    this.name = 'TableNotReadyError';
    this.tableName = tableName;
    this.status = status;
  }
}

/**
 * Reglas de infraestructura expresadas como una especificación verificable.
 * El esquema requerido se deriva del contrato lógico y se compara contra la
 * descripción física sin ejecutar llamadas a AWS.
 */
export class OrdersTableSchema {
  expectedContract(): TableContract {
    throw new Error('TODO(reto): expectedContract');
  }

  assertCompatible(description: TableDescription): void {
    throw new Error('TODO(reto): assertCompatible');
  }

  assertReady(description: TableDescription): void {
    throw new Error('TODO(reto): assertReady');
  }
}

// === ARCHIVO: app/src/orders/core/services/OrderService.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidOrderError, OrderNotFoundError } from '../domain/errors/OrderErrors';
import {
  Order,
  OrderItemInput,
  OrderStatus,
  UpdateOrderCommand,
  UpdateOrderStatusCommand,
} from '../domain/models/Order';
import { Clock } from '../domain/ports/Clock';
import { IdGenerator, validateGeneratedOrderId } from '../domain/ports/IdGenerator';
import { OrderRepository } from '../domain/ports/OrderRepository';
import {
  CreateOrderInput,
  OrderUseCases,
  UpdateOrderInput,
} from '../domain/ports/OrderUseCases';

/**
 * Error de validación de frontera de aplicación. Se mantiene separado de los
 * errores de persistencia para que los adaptadores HTTP lo traduzcan a 400.
 */
export class ValidationError extends Error {
  public readonly code = 'VALIDATION_ERROR';
  public readonly statusCode = 400;
  public readonly details: string[];

  constructor(message: string, details: string[] = []) {
    super(message);
    this.name = 'ValidationError';
    this.details = details;
  }

  toResponse(): { code: string; message: string; details?: string[] } {
    return {
      code: this.code,
      message: this.message,
      ...(this.details.length > 0 ? { details: this.details } : {}),
    };
  }
}

function requireText(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new ValidationError(`${field} is required`, [
      `${field} must be a non-empty string`,
    ]);
  }
  return value.trim();
}

function normalizeItems(items: unknown): OrderItemInput[] {
  if (!Array.isArray(items) || items.length === 0) {
    throw new ValidationError('The order must contain at least one item', [
      'items must be a non-empty array',
    ]);
  }

  const details: string[] = [];
  const normalized = items.map((rawItem, index) => {
    if (typeof rawItem !== 'object' || rawItem === null) {
      details.push(`items[${index}] must be an object`);
      return { productId: '', quantity: 0, unitPrice: 0 };
    }

    const item = rawItem as Partial<OrderItemInput>;
    const productId =
      typeof item.productId === 'string' ? item.productId.trim() : '';
    if (productId.length === 0) {
      details.push(`items[${index}].productId must be a non-empty string`);
    }
    if (
      typeof item.quantity !== 'number' ||
      !Number.isInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      details.push(`items[${index}].quantity must be a positive integer`);
    }
    if (
      typeof item.unitPrice !== 'number' ||
      !Number.isFinite(item.unitPrice) ||
      item.unitPrice < 0
    ) {
      details.push(`items[${index}].unitPrice must be a non-negative number`);
    }

    return {
      productId,
      quantity: typeof item.quantity === 'number' ? item.quantity : 0,
      unitPrice: typeof item.unitPrice === 'number' ? item.unitPrice : 0,
    };
  });

  if (details.length > 0) {
    throw new ValidationError('The order items are invalid', details);
  }
  return normalized;
}

/**
 * Casos de uso de escritura y consulta puntual. El servicio valida comandos,
 * calcula invariantes del agregado y delega la persistencia en el puerto.
 */
export class OrderService implements OrderUseCases {
  constructor(
    private readonly repository: OrderRepository,
    private readonly ids: IdGenerator,
    private readonly clock: Clock,
  ) {}

  async create(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): create');
  }

  async get(orderId: string): Promise<Order> {
    throw new Error('TODO(reto): get');
  }

  async update(orderId: string, input: UpdateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): update');
  }

  async delete(orderId: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  async createOrder(command: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): createOrder');
  }

  async getOrderById(orderId: string): Promise<Order> {
    throw new Error('TODO(reto): getOrderById');
  }

  async updateOrder(orderId: string, command: UpdateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): updateOrder');
  }

  async deleteOrder(orderId: string): Promise<void> {
    throw new Error('TODO(reto): deleteOrder');
  }

  async updateOrderStatus(
    orderId: string,
    command: UpdateOrderStatusCommand,
  ): Promise<Order> {
    throw new Error('TODO(reto): updateOrderStatus');
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<Order> {
    throw new Error('TODO(reto): updateStatus');
  }

  private now(): string {
    throw new Error('TODO(reto): now');
  }
}

// === ARCHIVO: app/src/orders/adapters/outbound/persistence/DynamoOrderRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import type {
  ListOrdersQuery,
  Order,
  OrderPage,
} from '../../../core/domain/models/Order';
import type { OrderRepository } from '../../../core/domain/ports/OrderRepository';

export type OrderPageQuery = ListOrdersQuery;

export class RepositoryUnavailableError extends Error {
  public readonly code = 'REPOSITORY_UNAVAILABLE';
  public readonly statusCode = 503;
  public readonly cause: unknown;

  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = 'RepositoryUnavailableError';
    this.cause = cause;
  }
}

function isConditionalCheckFailed(error: unknown): boolean {
  return (
    error instanceof ConditionalCheckFailedException ||
    (typeof error === 'object' &&
      error !== null &&
      (error as { name?: string }).name === 'ConditionalCheckFailedException')
  );
}

/**
 * Adaptador de persistencia del agregado sobre DynamoDB. Toda la forma de los
 * elementos queda encapsulada aquí: el núcleo solo conoce Order y sus puertos.
 */
export class DynamoOrderRepository implements OrderRepository {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly customerIndexName: string,
  ) {}

  async save(order: Order): Promise<void> {
    throw new Error('TODO(reto): save');
  }

  async findById(orderId: string): Promise<Order | null> {
    throw new Error('TODO(reto): findById');
  }

  async delete(orderId: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  async update(order: Order): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async queryPage(query: OrderPageQuery): Promise<OrderPage> {
    throw new Error('TODO(reto): queryPage');
  }

  async listByCustomer(query: ListOrdersQuery): Promise<OrderPage> {
    throw new Error('TODO(reto): listByCustomer');
  }

  private async run<T>(
    operation: string,
    action: () => Promise<T>,
    onConditionalFailure?: () => Error,
  ): Promise<T> {
    throw new Error('TODO(reto): run');
  }
}

// === ARCHIVO: app/src/orders/adapters/inbound/http/OrderController.ts ===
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

// === ARCHIVO: app/src/orders/core/services/ListOrders.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type {
  ListOrdersInput,
  ListOrdersQuery,
  Order,
  OrderPage,
} from '../domain/models/Order';
import type { ListOrdersUseCase } from '../domain/ports/ListOrdersUseCase';
import type { OrderRepository } from '../domain/ports/OrderRepository';
import { ValidationError } from './OrderService';

export const MIN_ORDERS_PAGE_SIZE = 1;
export const MAX_ORDERS_PAGE_SIZE = 100;
export const DEFAULT_ORDERS_PAGE_SIZE = 20;

const CURSOR_PATTERN = /^[A-Za-z0-9_-]+={0,2}$/;

/**
 * Error de borde para cursores opacos que no pueden decodificarse o que no
 * contienen una clave de continuación utilizable.
 */
export class InvalidCursorError extends Error {
  public readonly code = 'INVALID_CURSOR';
  public readonly statusCode = 400;
  public readonly details: string[];

  constructor(
    message = 'The pagination cursor is invalid',
    details: string[] = [],
  ) {
    super(message);
    this.name = 'InvalidCursorError';
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toResponse(): { code: string; message: string; details?: string[] } {
    if (this.details.length === 0) {
      return { code: this.code, message: this.message };
    }
    return { code: this.code, message: this.message, details: this.details };
  }
}

/**
 * Caso de uso de lectura paginada por cliente. El cursor viaja como texto
 * base64url opaco, pero se valida antes de tocar el repositorio para evitar
 * lecturas con claves corruptas o parámetros sin cota.
 */
export class ListOrders implements ListOrdersUseCase {
  constructor(private readonly repository: OrderRepository) {}

  async execute(input: ListOrdersInput): Promise<OrderPage> {
    throw new Error('TODO(reto): execute');
  }

  private normalizeCustomerId(value: unknown): string {
    throw new Error('TODO(reto): normalizeCustomerId');
  }

  private normalizeLimit(value: unknown): number {
    throw new Error('TODO(reto): normalizeLimit');
  }

  private normalizeCursor(value: unknown): string | undefined {
    throw new Error('TODO(reto): normalizeCursor');
  }

  private resolveNextCursor(
    page: OrderPage | undefined,
    orders: Order[],
    limit: number,
  ): string | undefined {
    throw new Error('TODO(reto): resolveNextCursor');
  }
}

function decodeCursor(cursor: string): Record<string, unknown> {
  if (!CURSOR_PATTERN.test(cursor)) {
    throw new InvalidCursorError('The pagination cursor is invalid', [
      'cursor must use the base64url alphabet',
    ]);
  }

  let decoded: string;
  try {
    decoded = Buffer.from(cursor, 'base64url').toString('utf8');
  } catch {
    throw new InvalidCursorError('The pagination cursor is invalid', [
      'cursor could not be decoded',
    ]);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(decoded);
  } catch {
    throw new InvalidCursorError('The pagination cursor is invalid', [
      'cursor does not contain a valid continuation key',
    ]);
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    Array.isArray(parsed) ||
    Object.keys(parsed).length === 0
  ) {
    throw new InvalidCursorError('The pagination cursor is invalid', [
      'cursor does not contain a continuation key',
    ]);
  }

  return parsed as Record<string, unknown>;
}

function encodeCursor(key: Record<string, unknown>): string {
  return Buffer.from(JSON.stringify(key), 'utf8').toString('base64url');
}

// === ARCHIVO: app/src/orders/adapters/inbound/http/OrderQueryController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Request, Response, Router } from 'express';

import { InvalidOrderError } from '../../../core/domain/errors/OrderErrors';
import type {
  ListOrdersInput,
  Order,
  OrderPageResponse,
  OrderResponse,
} from '../../../core/domain/models/Order';
import type { ListOrdersUseCase } from '../../../core/domain/ports/ListOrdersUseCase';
import { InvalidCursorError } from '../../../core/services/ListOrders';
import { ValidationError } from '../../../core/services/OrderService';

export type HttpRequest = Request;
export type HttpResponse = Response;

interface ErrorBody {
  code: string;
  message: string;
  details?: string[];
}

/**
 * Adaptador HTTP de la consulta paginada. La validación de forma de la query
 * string se resuelve aquí; las reglas de paginación permanecen en el caso de
 * uso para que también apliquen a otros adaptadores.
 */
export class OrderQueryController {
  constructor(private readonly useCase: ListOrdersUseCase) {}

  registerRoutes(router: Router): void {
    router.get('/orders', (req, res) => {
      throw new Error('TODO(reto): get');
    });
  }

  async list(req: HttpRequest, res: HttpResponse): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  private readCustomerId(value: unknown): string {
    throw new Error('TODO(reto): readCustomerId');
  }

  private readLimit(value: unknown): number | undefined {
    throw new Error('TODO(reto): readLimit');
  }

  private readCursor(value: unknown): string | undefined {
    throw new Error('TODO(reto): readCursor');
  }

  private handleError(res: HttpResponse, error: unknown): void {
    throw new Error('TODO(reto): handleError');
  }
}

function readSingleQueryValue(
  value: unknown,
  parameterName: string,
): string | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== 'string') {
    throw new ValidationError('Invalid query parameters', [
      `${parameterName} must be a single value`,
    ]);
  }
  return value;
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

function buildErrorBody(
  code: string,
  message: string,
  details?: string[],
): ErrorBody {
  if (details !== undefined && details.length > 0) {
    return { code, message, details };
  }
  return { code, message };
}

function isClientError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as { statusCode?: unknown }).statusCode === 400
  );
}

function buildUnknownErrorBody(error: unknown): ErrorBody {
  const candidate = error as {
    code?: unknown;
    message?: unknown;
    details?: unknown;
  };
  const code =
    typeof candidate.code === 'string' ? candidate.code : 'VALIDATION_ERROR';
  const message =
    typeof candidate.message === 'string'
      ? candidate.message
      : 'The query parameters are invalid';
  const details = Array.isArray(candidate.details)
    ? candidate.details.filter(
        (detail): detail is string => typeof detail === 'string',
      )
    : undefined;
  return buildErrorBody(code, message, details);
}

// === ARCHIVO: app/src/orders/core/domain/ports/Clock.ts ===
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

// === ARCHIVO: app/src/orders/core/domain/ports/ListOrdersUseCase.ts ===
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

// === ARCHIVO: app/src/orders/adapters/outbound/persistence/OrderRecord.ts ===
import {
  Order,
  type OrderItemInput,
  type OrderStatus,
} from '../../../core/domain/models/Order';

/**
 * Representación plana de una orden tal como se almacena en DynamoDB.
 * Los nombres coinciden con los atributos de la tabla y del índice por cliente.
 */
export interface OrderRecord {
  orderId: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItemRecord[];
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItemRecord {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export type OrderRecordItem = OrderItemRecord;
export type DynamoOrderRecord = OrderRecord;
export type OrderPersistenceRecord = OrderRecord;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requiredString(value: unknown, attribute: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Invalid DynamoDB order record: ${attribute} is required`);
  }
  return value;
}

function requiredNumber(value: unknown, attribute: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Invalid DynamoDB order record: ${attribute} must be a number`);
  }
  return value;
}

function toItemRecord(item: OrderItemInput): OrderItemRecord {
  return {
    productId: item.productId,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  };
}

function readItem(value: unknown, index: number): OrderItemRecord {
  if (!isRecord(value)) {
    throw new Error(
      `Invalid DynamoDB order record: items[${index}] must be an object`,
    );
  }

  return {
    productId: requiredString(value.productId, `items[${index}].productId`),
    quantity: requiredNumber(value.quantity, `items[${index}].quantity`),
    unitPrice: requiredNumber(value.unitPrice, `items[${index}].unitPrice`),
  };
}

/**
 * Convierte el agregado a un elemento apto para PutItem o UpdateItem.
 * Se copian los productos para evitar compartir colecciones mutables con el dominio.
 */
export function toOrderRecord(order: Order): OrderRecord {
  return {
    orderId: order.orderId,
    customerId: order.customerId,
    status: order.status,
    items: order.items.map(toItemRecord),
    total: order.total,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

/**
 * Reconstruye el agregado desde un elemento DynamoDB. La validación de forma
 * protege la frontera de persistencia; las invariantes siguen perteneciendo a Order.
 */
export function toDomainOrder(
  record: OrderRecord | Record<string, unknown>,
): Order {
  if (!isRecord(record)) {
    throw new Error('Invalid DynamoDB order record: expected an object');
  }

  if (!Array.isArray(record.items)) {
    throw new Error('Invalid DynamoDB order record: items must be an array');
  }

  return Order.rehydrate({
    orderId: requiredString(record.orderId, 'orderId'),
    customerId: requiredString(record.customerId, 'customerId'),
    status: requiredString(record.status, 'status'),
    items: record.items.map(readItem),
    total: requiredNumber(record.total, 'total'),
    createdAt: requiredString(record.createdAt, 'createdAt'),
    updatedAt: requiredString(record.updatedAt, 'updatedAt'),
  });
}

export const orderToRecord = toOrderRecord;
export const recordToOrder = toDomainOrder;

export const toOrder = toDomainOrder;
export const toDomain = toDomainOrder;
export const fromOrderRecord = toDomainOrder;
export const mapRecordToOrder = toDomainOrder;
export const mapOrderRecordToDomain = toDomainOrder;

export const fromOrder = toOrderRecord;
export const toPersistence = toOrderRecord;
export const toPersistenceRecord = toOrderRecord;
export const mapOrderToRecord = toOrderRecord;

/**
 * Fachada opcional para adaptadores que prefieren agrupar el mapeo en un objeto.
 */
export class OrderRecordMapper {
  static toRecord(order: Order): OrderRecord {
    return toOrderRecord(order);
  }

  static toPersistence(order: Order): OrderRecord {
    return toOrderRecord(order);
  }

  static toDomain(record: OrderRecord | Record<string, unknown>): Order {
    return toDomainOrder(record);
  }

  static toOrder(record: OrderRecord | Record<string, unknown>): Order {
    return toDomainOrder(record);
  }

  toRecord(order: Order): OrderRecord {
    return toOrderRecord(order);
  }

  toDomain(record: OrderRecord | Record<string, unknown>): Order {
    return toDomainOrder(record);
  }
}

// === ARCHIVO: app/src/orders/adapters/outbound/persistence/DynamoOrdersTableVerifier.ts ===
import {
  DescribeTableCommand,
  ResourceNotFoundException,
  type TableDescription as AwsTableDescription,
} from '@aws-sdk/client-dynamodb';

import {
  OrdersTableSchema,
  TableNotReadyError,
  type TableDescription,
} from '../../../core/domain/schema/OrdersTableSchema';
import { dynamoDbClient } from '../config/dynamoDbClient';

/**
 * Resumen de la verificación. Los indicadores solo llegan en verdadero cuando
 * la descripción real superó tanto el contrato de claves e índices como la
 * comprobación de disponibilidad.
 */
export interface OrdersTableVerificationResult {
  readonly tableName: string;
  readonly tableStatus: string;
  readonly indexNames: string[];
  readonly compatible: boolean;
  readonly ready: boolean;
}

/**
 * Adaptador de infraestructura que consulta los metadatos de DynamoDB y los
 * entrega al esquema de dominio. La comparación y la decisión de disponibilidad
 * pertenecen a OrdersTableSchema; aquí solo se obtiene la descripción, se
 * normaliza y se consume la pieza de dominio.
 */
export class DynamoOrdersTableVerifier {
  private readonly tableSchema = new OrdersTableSchema();

  constructor(
    private readonly client: typeof dynamoDbClient = dynamoDbClient,
    private readonly configuredTableName?: string,
  ) {}

  async verify(): Promise<OrdersTableVerificationResult> {
    const tableName = this.resolveTableName();
    const description = await this.describeTable(tableName);

    this.tableSchema.assertCompatible(description);
    this.tableSchema.assertReady(description);

    return {
      tableName,
      tableStatus: description.TableStatus ?? 'UNKNOWN',
      indexNames: (description.GlobalSecondaryIndexes ?? [])
        .map((index) => index.IndexName)
        .filter((name): name is string => typeof name === 'string'),
      compatible: true,
      ready: true,
    };
  }

  /**
   * Alias de verify() para el arranque: lanza si la tabla no existe, no es
   * compatible o todavía no está activa.
   */
  async assertReady(): Promise<void> {
    await this.verify();
  }

  private resolveTableName(): string {
    const configured = this.configuredTableName ?? process.env.ORDERS_TABLE_NAME;
    if (typeof configured === 'string' && configured.trim().length > 0) {
      return configured.trim();
    }
    return this.tableSchema.expectedContract().tableName;
  }

  private async describeTable(tableName: string): Promise<TableDescription> {
    let table: AwsTableDescription | undefined;

    try {
      const output = await this.client.send(
        new DescribeTableCommand({ TableName: tableName }),
      );
      table = output.Table;
    } catch (error) {
      if (this.isTableNotFound(error)) {
        throw new TableNotReadyError(tableName, 'NOT_FOUND');
      }
      throw error;
    }

    if (!table) {
      throw new TableNotReadyError(tableName, 'NOT_FOUND');
    }

    return this.toContractDescription(table);
  }

  private isTableNotFound(error: unknown): boolean {
    if (error instanceof ResourceNotFoundException) {
      return true;
    }
    return (
      typeof error === 'object' &&
      error !== null &&
      (error as { name?: unknown }).name === 'ResourceNotFoundException'
    );
  }

  /**
   * Reduce la respuesta del SDK a la forma estructural que entiende el
   * contrato de dominio, evitando filtrar tipos de AWS hacia el núcleo.
   */
  private toContractDescription(
    table: AwsTableDescription,
  ): TableDescription {
    return {
      TableName: table.TableName,
      TableStatus: table.TableStatus,
      KeySchema: table.KeySchema?.map((key) => ({
        AttributeName: key.AttributeName,
        KeyType: key.KeyType,
      })),
      AttributeDefinitions: table.AttributeDefinitions?.map((attribute) => ({
        AttributeName: attribute.AttributeName,
        AttributeType: attribute.AttributeType,
      })),
      GlobalSecondaryIndexes: table.GlobalSecondaryIndexes?.map((index) => ({
        IndexName: index.IndexName,
        IndexStatus: index.IndexStatus,
        KeySchema: index.KeySchema?.map((key) => ({
          AttributeName: key.AttributeName,
          KeyType: key.KeyType,
        })),
        Projection: index.Projection
          ? {
              ProjectionType: index.Projection.ProjectionType as
                | 'ALL'
                | 'KEYS_ONLY'
                | 'INCLUDE'
                | undefined,
              NonKeyAttributes: index.Projection.NonKeyAttributes,
            }
          : undefined,
      })),
      BillingModeSummary: table.BillingModeSummary
        ? { BillingMode: table.BillingModeSummary.BillingMode }
        : undefined,
    };
  }
}

// === ARCHIVO: app/src/orders/adapters/outbound/system/SystemIdGenerator.ts ===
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

// === ARCHIVO: app/src/orders/adapters/outbound/system/SystemClock.ts ===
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

// === ARCHIVO: app/src/orders/adapters/outbound/config/OrdersEnvironment.ts ===
export const DEFAULT_PORT = 3000;
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';
export const DEFAULT_ORDERS_GSI_NAME = 'customerId-createdAt-index';

export interface OrdersEnvironment {
  readonly port: number;
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly ordersGsiName: string;
  readonly dynamoDbEndpoint?: string;
  readonly nodeEnv?: string;
  readonly region?: string;
  readonly tableName?: string;
  readonly customerIndexName?: string;
  readonly endpoint?: string;
  readonly isProduction?: boolean;
}

export interface OrdersEnvironmentValues {
  readonly port?: number | string;
  readonly awsRegion?: string;
  readonly ordersTableName?: string;
  readonly ordersGsiName?: string;
  readonly dynamoDbEndpoint?: string;
  readonly nodeEnv?: string;
}

export type OrdersEnvironmentInput =
  | OrdersEnvironment
  | OrdersEnvironmentValues
  | NodeJS.ProcessEnv;

export class OrdersEnvironmentError extends Error {
  public readonly code = 'ORDERS_ENVIRONMENT_INVALID';

  constructor(
    message: string,
    public readonly variableName?: string,
  ) {
    super(message);
    this.name = 'OrdersEnvironmentError';
  }
}

export function buildOrdersEnvironment(
  values: OrdersEnvironmentValues = {},
): OrdersEnvironment {
  const port = normalizePort(values.port);
  const awsRegion = normalizeText(values.awsRegion, DEFAULT_AWS_REGION);
  const ordersTableName = normalizeText(
    values.ordersTableName,
    DEFAULT_ORDERS_TABLE_NAME,
  );
  const ordersGsiName = normalizeText(
    values.ordersGsiName,
    DEFAULT_ORDERS_GSI_NAME,
  );
  const dynamoDbEndpoint = normalizeOptionalText(values.dynamoDbEndpoint);
  const nodeEnv = normalizeText(values.nodeEnv, 'development');

  return {
    port,
    awsRegion,
    ordersTableName,
    ordersGsiName,
    dynamoDbEndpoint,
    nodeEnv,
    region: awsRegion,
    tableName: ordersTableName,
    customerIndexName: ordersGsiName,
    endpoint: dynamoDbEndpoint,
    isProduction: nodeEnv === 'production',
  };
}

export function loadOrdersEnvironment(
  source: NodeJS.ProcessEnv = process.env,
): OrdersEnvironment {
  const endpoint =
    readText(source.DYNAMODB_ENDPOINT) ??
    readText(source.AWS_ENDPOINT_URL_DYNAMODB);

  return buildOrdersEnvironment({
    port: readText(source.PORT),
    awsRegion:
      readText(source.AWS_REGION) ?? readText(source.AWS_DEFAULT_REGION),
    ordersTableName: readText(source.ORDERS_TABLE_NAME),
    ordersGsiName: readText(source.ORDERS_GSI_NAME),
    dynamoDbEndpoint: endpoint,
    nodeEnv: readText(source.NODE_ENV),
  });
}

export function resolveOrdersEnvironment(
  source?: OrdersEnvironmentInput,
): OrdersEnvironment {
  if (isOrdersEnvironment(source)) {
    return source;
  }
  if (isOrdersEnvironmentValues(source)) {
    return buildOrdersEnvironment(source);
  }
  return loadOrdersEnvironment(source as NodeJS.ProcessEnv | undefined);
}

export function isOrdersEnvironment(
  value: unknown,
): value is OrdersEnvironment {
  if (!isRecord(value)) {
    return false;
  }
  return (
    typeof value.port === 'number' &&
    typeof value.awsRegion === 'string' &&
    typeof value.ordersTableName === 'string' &&
    typeof value.ordersGsiName === 'string'
  );
}

export const readOrdersEnvironment = loadOrdersEnvironment;
export const getOrdersEnvironment = loadOrdersEnvironment;
export const loadOrdersConfig = loadOrdersEnvironment;

export const OrdersEnvironment = {
  create: buildOrdersEnvironment,
  load: loadOrdersEnvironment,
  fromEnv: loadOrdersEnvironment,
  fromProcessEnv: loadOrdersEnvironment,
  from(source?: OrdersEnvironmentInput): OrdersEnvironment {
    return resolveOrdersEnvironment(source);
  },
};

function isOrdersEnvironmentValues(
  value: unknown,
): value is OrdersEnvironmentValues {
  if (!isRecord(value) || isOrdersEnvironment(value)) {
    return false;
  }
  return (
    'port' in value ||
    'awsRegion' in value ||
    'ordersTableName' in value ||
    'ordersGsiName' in value ||
    'dynamoDbEndpoint' in value ||
    'nodeEnv' in value
  );
}

function normalizePort(value: number | string | undefined): number {
  if (value === undefined || value === '') {
    return DEFAULT_PORT;
  }
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new OrdersEnvironmentError(
      'PORT must be an integer between 1 and 65535',
      'PORT',
    );
  }
  return parsed;
}

function normalizeText(
  value: string | undefined,
  fallback: string,
): string {
  const normalized = readText(value);
  return normalized ?? fallback;
}

function normalizeOptionalText(
  value: string | undefined,
): string | undefined {
  return readText(value);
}

function readText(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

// === ARCHIVO: app/src/orders/adapters/outbound/config/dynamoDbClient.ts ===
import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  resolveOrdersEnvironment,
  type OrdersEnvironmentInput,
} from './OrdersEnvironment';

const DOCUMENT_CLIENT_OPTIONS = {
  marshallOptions: {
    removeUndefinedValues: true,
    convertClassInstanceToMap: false,
    convertEmptyValues: false,
  },
  unmarshallOptions: {
    wrapNumbers: false,
  },
} as const;

export function buildDynamoDbClientConfig(
  environment?: OrdersEnvironmentInput,
): DynamoDBClientConfig {
  const resolved = resolveOrdersEnvironment(environment);
  const config: DynamoDBClientConfig = {
    region: resolved.awsRegion,
  };
  if (resolved.dynamoDbEndpoint !== undefined) {
    config.endpoint = resolved.dynamoDbEndpoint;
  }
  return config;
}

export function createDynamoDbClient(
  environment?: OrdersEnvironmentInput,
): DynamoDBClient {
  return new DynamoDBClient(buildDynamoDbClientConfig(environment));
}

export function createDynamoDbDocumentClient(
  source?: OrdersEnvironmentInput | DynamoDBClient,
): DynamoDBDocumentClient {
  const baseClient =
    source instanceof DynamoDBClient
      ? source
      : createDynamoDbClient(source);
  return DynamoDBDocumentClient.from(baseClient, DOCUMENT_CLIENT_OPTIONS);
}

export function createDynamoDocumentClient(
  source?: OrdersEnvironmentInput | DynamoDBClient,
): DynamoDBDocumentClient {
  return createDynamoDbDocumentClient(source);
}

export function createDynamoDbDocumentClientFrom(
  client: DynamoDBClient,
): DynamoDBDocumentClient {
  return DynamoDBDocumentClient.from(client, DOCUMENT_CLIENT_OPTIONS);
}

export const createOrdersDynamoDbClient = createDynamoDbClient;
export const createOrdersDynamoDbDocumentClient =
  createDynamoDbDocumentClient;
export const createDocumentClient = createDynamoDbDocumentClient;

/**
 * Cliente base de DynamoDB compartido por el adaptador de persistencia.
 * Se construye con la configuración por defecto del entorno de la aplicación.
 */
export const dynamoDbClient: DynamoDBClient = createDynamoDbClient();

// === ARCHIVO: app/src/orders/composition/ordersContainer.ts ===
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import {
  isOrdersEnvironment,
  resolveOrdersEnvironment,
  type OrdersEnvironment,
  type OrdersEnvironmentInput,
} from '../adapters/outbound/config/OrdersEnvironment';
import {
  createDynamoDbClient,
  createDynamoDbDocumentClient,
} from '../adapters/outbound/config/dynamoDbClient';
import { DynamoOrderRepository } from '../adapters/outbound/persistence/DynamoOrderRepository';
import { DynamoOrdersTableVerifier } from '../adapters/outbound/persistence/DynamoOrdersTableVerifier';
import { SystemClock } from '../adapters/outbound/system/SystemClock';
import { SystemIdGenerator } from '../adapters/outbound/system/SystemIdGenerator';
import type { Clock } from '../core/domain/ports/Clock';
import type { IdGenerator } from '../core/domain/ports/IdGenerator';
import { OrdersTableSchema } from '../core/domain/schema/OrdersTableSchema';

/**
 * Opciones de composición. El contenedor solo ensambla infraestructura
 * compartida: los casos de uso y controladores se construyen con sus propias
 * piezas y reciben estas dependencias por constructor.
 */
export interface OrdersContainerOptions {
  readonly environment?: OrdersEnvironmentInput;
  readonly config?: OrdersEnvironmentInput;
  readonly dynamoDbClient?: DynamoDBDocumentClient;
  readonly documentClient?: DynamoDBDocumentClient;
  readonly dynamoDbBaseClient?: DynamoDBClient;
  readonly baseClient?: DynamoDBClient;
  readonly orderRepository?: DynamoOrderRepository;
  readonly repository?: DynamoOrderRepository;
  readonly tableVerifier?: DynamoOrdersTableVerifier;
  readonly tableSchema?: OrdersTableSchema;
  readonly idGenerator?: SystemIdGenerator;
  readonly clock?: Clock;
}

export interface OrdersContainer {
  readonly environment: OrdersEnvironment;
  readonly dynamoDbClient: DynamoDBDocumentClient;
  readonly documentClient: DynamoDBDocumentClient;
  readonly dynamoDbBaseClient: DynamoDBClient;
  readonly baseClient: DynamoDBClient;
  readonly ordersTableSchema: OrdersTableSchema;
  readonly tableSchema: OrdersTableSchema;
  readonly orderRepository: DynamoOrderRepository;
  readonly ordersRepository: DynamoOrderRepository;
  readonly repository: DynamoOrderRepository;
  readonly idGenerator: IdGenerator;
  readonly clock: Clock;
  readonly tableVerifier: DynamoOrdersTableVerifier;
  readonly ordersTableVerifier: DynamoOrdersTableVerifier;
}

export type OrdersContainerInput =
  | OrdersContainerOptions
  | OrdersEnvironmentInput;

export type OrdersModule = OrdersContainer;
export type OrdersDependencies = OrdersContainer;
export type OrdersComposition = OrdersContainer;

export function createOrdersContainer(
  options: OrdersContainerInput = {},
  clientOverride?: DynamoDBDocumentClient | DynamoDBClient,
): OrdersContainer {
  const normalized = applyClientOverride(
    normalizeContainerOptions(options),
    clientOverride,
  );
  const environment = resolveOrdersEnvironment(
    normalized.environment ?? normalized.config,
  );
  const baseClient =
    normalized.dynamoDbBaseClient ??
    normalized.baseClient ??
    createDynamoDbClient(environment);
  const documentClient =
    normalized.dynamoDbClient ??
    normalized.documentClient ??
    createDynamoDbDocumentClient(baseClient);
  const tableSchema = normalized.tableSchema ?? new OrdersTableSchema();
  const idGenerator = normalized.idGenerator ?? new SystemIdGenerator();
  const clock = normalized.clock ?? new SystemClock();
  const orderRepository =
    normalized.orderRepository ??
    normalized.repository ??
    new DynamoOrderRepository(
      documentClient,
      environment.ordersTableName,
      environment.ordersGsiName,
    );
  const tableVerifier =
    normalized.tableVerifier ??
    new DynamoOrdersTableVerifier(
      baseClient as unknown as ConstructorParameters<typeof DynamoOrdersTableVerifier>[0],
      environment.ordersTableName,
    );

  return {
    environment,
    dynamoDbClient: documentClient,
    documentClient,
    dynamoDbBaseClient: baseClient,
    baseClient,
    ordersTableSchema: tableSchema,
    tableSchema,
    orderRepository,
    ordersRepository: orderRepository,
    repository: orderRepository,
    idGenerator,
    clock,
    tableVerifier,
    ordersTableVerifier: tableVerifier,
  };
}

export const buildOrdersContainer = createOrdersContainer;
export const createOrdersModule = createOrdersContainer;
export const buildOrdersModule = createOrdersContainer;
export const createOrdersComposition = createOrdersContainer;
export const createOrdersDependencies = createOrdersContainer;
export const createContainer = createOrdersContainer;
export const ordersContainer = createOrdersContainer;

let defaultOrdersContainer: OrdersContainer | undefined;

export function getOrdersContainer(
  options?: OrdersContainerInput,
  clientOverride?: DynamoDBDocumentClient | DynamoDBClient,
): OrdersContainer {
  if (defaultOrdersContainer === undefined) {
    defaultOrdersContainer = createOrdersContainer(options, clientOverride);
  }
  return defaultOrdersContainer;
}

export default createOrdersContainer;

function normalizeContainerOptions(
  input: OrdersContainerInput,
): OrdersContainerOptions {
  if (isOrdersEnvironment(input)) {
    return { environment: input };
  }
  if (isOrdersContainerOptions(input)) {
    return input;
  }
  return {
    environment: resolveOrdersEnvironment(input as OrdersEnvironmentInput),
  };
}

function isOrdersContainerOptions(
  value: unknown,
): value is OrdersContainerOptions {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const optionKeys: Array<keyof OrdersContainerOptions> = [
    'environment',
    'config',
    'dynamoDbClient',
    'documentClient',
    'dynamoDbBaseClient',
    'baseClient',
    'orderRepository',
    'repository',
    'tableVerifier',
    'tableSchema',
    'idGenerator',
    'clock',
  ];
  return optionKeys.some((key) => key in value);
}

function applyClientOverride(
  options: OrdersContainerOptions,
  client?: DynamoDBDocumentClient | DynamoDBClient,
): OrdersContainerOptions {
  if (client === undefined) {
    return options;
  }
  if (client instanceof DynamoDBClient) {
    return {
      ...options,
      dynamoDbBaseClient: options.dynamoDbBaseClient ?? client,
    };
  }
  return {
    ...options,
    dynamoDbClient: options.dynamoDbClient ?? client,
  };
}

// === ARCHIVO: app/src/shared/http/errorHandler.ts ===
import type { NextFunction, Request, Response } from 'express';
import { OrderDomainError } from '../../orders/core/domain/errors/OrderErrors';

/**
 * Forma publica de los errores que cruzan la frontera HTTP. El contrato es el
 * mismo para validaciones, ordenes inexistentes y fallos inesperados, de modo
 * que los consumidores de la API puedan tratar todos los errores igual.
 */
export interface HttpErrorResponseBody {
  code: string;
  message: string;
  details?: string[];
}

export interface NormalizedHttpError {
  statusCode: number;
  body: HttpErrorResponseBody;
  isServerError: boolean;
}

/** Alias local para tratar de forma uniforme los errores del dominio. */
export type OrderError = OrderDomainError;

const INTERNAL_ERROR_CODE = 'INTERNAL_ERROR';
const INTERNAL_ERROR_MESSAGE = 'An unexpected error occurred';
const REQUEST_ERROR_CODE = 'REQUEST_ERROR';
const INVALID_JSON_CODE = 'INVALID_JSON_BODY';
const PAYLOAD_TOO_LARGE_CODE = 'PAYLOAD_TOO_LARGE';
const DEFAULT_CLIENT_MESSAGE = 'The request could not be processed';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeStatusCode(value: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    return undefined;
  }
  if (value < 400 || value > 599) {
    return undefined;
  }
  return value;
}

function readDetails(source: Record<string, unknown>): string[] | undefined {
  const rawDetails = source.details;
  if (!Array.isArray(rawDetails)) {
    return undefined;
  }
  const details = rawDetails.filter(
    (detail): detail is string =>
      typeof detail === 'string' && detail.trim().length > 0,
  );
  return details.length > 0 ? details : undefined;
}

function readMessage(value: unknown, fallback: string): string {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }
  return fallback;
}

function readCode(value: unknown, fallback: string): string {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value.trim();
  }
  return fallback;
}

/**
 * Los errores de body-parser llegan como objetos planos con una propiedad
 * `type`. Se traducen a respuestas controladas para no devolver el stack de
 * Express cuando el JSON del cliente esta mal formado.
 */
function isBodyParserError(
  error: unknown,
): error is Record<string, unknown> & { type: string } {
  return (
    isRecord(error) &&
    typeof error.type === 'string' &&
    error.type.startsWith('entity.')
  );
}

function normalizeBodyParserError(
  error: Record<string, unknown> & { type: string },
): NormalizedHttpError {
  if (error.type === 'entity.too.large') {
    return {
      statusCode: 413,
      isServerError: false,
      body: {
        code: PAYLOAD_TOO_LARGE_CODE,
        message: 'The request payload exceeds the allowed size',
      },
    };
  }

  if (error.type === 'entity.parse.failed') {
    return {
      statusCode: 400,
      isServerError: false,
      body: {
        code: INVALID_JSON_CODE,
        message: 'The request body is not valid JSON',
      },
    };
  }

  return {
    statusCode: 400,
    isServerError: false,
    body: {
      code: REQUEST_ERROR_CODE,
      message: 'The request body could not be read',
    },
  };
}

export function isOrderDomainError(error: unknown): error is OrderDomainError {
  return error instanceof OrderDomainError;
}

/**
 * Convierte cualquier error en un estado HTTP y un cuerpo estable. Los errores
 * de dominio aportan su propio codigo y estado; los errores de aplicacion con
 * forma compatible (statusCode, code, details) se respetan; el resto se trata
 * como fallo interno sin filtrar mensajes ni detalles de infraestructura.
 */
export function normalizeError(error: unknown): NormalizedHttpError {
  if (isOrderDomainError(error)) {
    const statusCode = normalizeStatusCode(error.statusCode) ?? 500;
    const code = readCode(error.code, INTERNAL_ERROR_CODE);

    if (statusCode >= 500) {
      return {
        statusCode,
        isServerError: true,
        body: { code, message: INTERNAL_ERROR_MESSAGE },
      };
    }

    const details = error.details.length > 0 ? error.details : undefined;
    return {
      statusCode,
      isServerError: false,
      body: {
        code,
        message: readMessage(error.message, DEFAULT_CLIENT_MESSAGE),
        ...(details ? { details } : {}),
      },
    };
  }

  if (isBodyParserError(error)) {
    return normalizeBodyParserError(error);
  }

  if (isRecord(error)) {
    const statusCode = normalizeStatusCode(error.statusCode ?? error.status);
    if (statusCode !== undefined) {
      const isServerError = statusCode >= 500;
      const code = readCode(
        error.code,
        isServerError ? INTERNAL_ERROR_CODE : REQUEST_ERROR_CODE,
      );
      const details = isServerError ? undefined : readDetails(error);
      return {
        statusCode,
        isServerError,
        body: {
          code,
          message: isServerError
            ? INTERNAL_ERROR_MESSAGE
            : readMessage(error.message, DEFAULT_CLIENT_MESSAGE),
          ...(details ? { details } : {}),
        },
      };
    }
  }

  return {
    statusCode: 500,
    isServerError: true,
    body: { code: INTERNAL_ERROR_CODE, message: INTERNAL_ERROR_MESSAGE },
  };
}

export function toErrorResponse(error: unknown): HttpErrorResponseBody {
  return normalizeError(error).body;
}

/**
 * Helper reutilizable por controladores que atrapan sus propios errores pero
 * quieren delegar la traduccion HTTP en un unico lugar.
 */
export function sendErrorResponse(
  res: Response,
  error: unknown,
): NormalizedHttpError {
  const normalized = normalizeError(error);
  if (!res.headersSent) {
    res.status(normalized.statusCode).json(normalized.body);
  }
  return normalized;
}

/**
 * Middleware final de Express. Debe registrarse despues de todas las rutas;
 * si la respuesta ya comenzo se delega en el manejador por defecto del
 * framework para no escribir dos veces la misma respuesta.
 */
export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  const normalized = sendErrorResponse(res, error);
  if (normalized.isServerError) {
    console.error(
      '[http] ' +
        req.method +
        ' ' +
        req.originalUrl +
        ' failed with status ' +
        normalized.statusCode,
      error,
    );
  }
}

/** Respuesta uniforme para rutas no registradas. */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    code: 'ROUTE_NOT_FOUND',
    message:
      'Route ' + req.method + ' ' + req.originalUrl + ' was not found',
  });
}

export default errorHandler;

// === ARCHIVO: app/src/main.ts ===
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

// === ARCHIVO: app/src/app.ts ===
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

// === ARCHIVO: app/src/server.ts ===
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

// === ARCHIVO: infra/README.md ===
# Infraestructura de órdenes con Terraform

Este repositorio define infraestructura en AWS mediante Terraform 1.10 y AWS Provider 5.x. La configuración utiliza un módulo reutilizable para la tabla de órdenes y sus recursos de acceso, junto con una composición raíz y valores específicos para el ambiente de desarrollo.

## Estructura del proyecto

- versions.tf: versiones requeridas de Terraform y de los proveedores.
- providers.tf: configuración del proveedor de AWS.
- variables.tf: variables de entrada de la configuración raíz.
- main.tf: composición de los módulos y recursos del ambiente.
- outputs.tf: valores expuestos después del despliegue.
- environments/dev/terraform.tfvars: valores de las variables para desarrollo.
- modules/orders_table/main.tf: definición principal de la tabla de órdenes.
- modules/orders_table/access_policy.tf: recursos de acceso asociados a la tabla.
- modules/orders_table/variables.tf: entradas configurables del módulo.
- modules/orders_table/outputs.tf: salidas del módulo que pueden consumir otros componentes.

## Requisitos previos

1. Terraform 1.10 o una versión compatible dentro de la misma línea.
2. Credenciales de AWS configuradas en el entorno local mediante el mecanismo habitual del AWS CLI, variables de entorno o un perfil compartido.
3. Permisos suficientes para consultar, crear, actualizar y eliminar los recursos declarados, además de permisos para leer el estado cuando corresponda.

No se deben escribir claves de acceso ni secretos directamente en los archivos de Terraform. Para utilizar un perfil local, puede configurarse la variable de entorno AWS_PROFILE antes de ejecutar los comandos.

## Preparación

Desde la raíz del repositorio, inicializar el directorio de trabajo y descargar los proveedores requeridos:

    terraform init

Para comprobar que la configuración sea sintácticamente válida:

    terraform validate

Para revisar el formato de todos los archivos y aplicar los ajustes necesarios:

    terraform fmt -check -recursive
    terraform fmt -recursive

El primer comando solo reporta diferencias; el segundo modifica los archivos para dejarlos con el formato canónico.

## Despliegue en desarrollo

Revisar el plan utilizando los valores del ambiente de desarrollo:

    terraform plan -var-file=environments/dev/terraform.tfvars

Aplicar los cambios únicamente después de revisar los recursos que Terraform propone crear, modificar o destruir:

    terraform apply -var-file=environments/dev/terraform.tfvars

Terraform solicitará una confirmación antes de modificar la infraestructura. El estado se conserva localmente mientras no se configure un backend remoto; por ese motivo, no debe eliminarse ni compartirse sin control el archivo de estado generado durante las pruebas.

## Validación posterior

Después de aplicar, consultar las salidas declaradas:

    terraform output

Verificar en la consola de AWS, o mediante las herramientas del cliente de AWS, que la tabla y la política de acceso corresponden a los valores del ambiente. También conviene ejecutar nuevamente el plan para comprobar que no existan cambios pendientes:

    terraform plan -var-file=environments/dev/terraform.tfvars

Un plan sin cambios confirma que la infraestructura conocida por el estado coincide con la configuración y con los valores suministrados.

## Eliminación del ambiente de prueba

Cuando los recursos de desarrollo ya no sean necesarios, revisar y confirmar su destrucción con el mismo archivo de variables:

    terraform destroy -var-file=environments/dev/terraform.tfvars

Este comando elimina la infraestructura administrada por esta configuración. Debe utilizarse con precaución y nunca como sustituto de una revisión del plan.

## Convenciones

- Mantener las versiones de Terraform y del proveedor centralizadas en versions.tf.
- Parametrizar los valores que cambian entre ambientes; no duplicar la definición del módulo.
- Revisar siempre el plan antes de aplicar o destruir.
- No versionar credenciales, archivos de estado ni el directorio local .terraform.
- Conservar los nombres de los recursos, las etiquetas y la configuración de acceso alineados con las convenciones del equipo y del ambiente.
>>>

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/modules/orders_table/variables.tf ===
# Entradas del módulo reutilizable. Los valores nulos permiten que la configuración
# raíz decida qué parámetros fija y cuáles delega en los valores seguros del módulo.
# Las validaciones usan try() para que un valor null no provoque errores de evaluación
# (Terraform no cortocircuita las operaciones dentro de || ni de contains/for).

variable "environment" {
  description = "Nombre del entorno donde se despliega la tabla, por ejemplo dev, qa o prod."
  type        = string
  default     = null

  validation {
    condition = try(
      length(var.environment) >= 2 &&
      length(var.environment) <= 32 &&
      can(regex("^[a-z0-9-]+$", var.environment)),
      var.environment == null
    )
    error_message = "El entorno debe tener entre 2 y 32 caracteres y usar solo minúsculas, números y guiones."
  }
}

variable "table_name" {
  description = "Nombre explícito de la tabla DynamoDB. Si se omite, se deriva del proyecto y el entorno."
  type        = string
  default     = null

  validation {
    condition     = try(can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name)), var.table_name == null)
    error_message = "El nombre de la tabla debe tener entre 3 y 255 caracteres y usar letras, números, punto, guion o guion bajo."
  }
}

variable "orders_table_name" {
  description = "Alias opcional para entornos que nombran la tabla como orders_table_name."
  type        = string
  default     = null
}

variable "dynamodb_table_name" {
  description = "Alias opcional para entornos que nombran la tabla como dynamodb_table_name."
  type        = string
  default     = null
}

variable "project_name" {
  description = "Nombre lógico del proyecto; se utiliza para derivar el nombre de la tabla y las etiquetas."
  type        = string
  default     = null
}

variable "name_prefix" {
  description = "Prefijo opcional para construir el nombre de la tabla cuando no se entrega table_name."
  type        = string
  default     = null
}

variable "billing_mode" {
  description = "Modo de capacidad de DynamoDB. PAY_PER_REQUEST evita aprovisionar capacidad para cargas variables."
  type        = string
  default     = null

  validation {
    condition     = try(contains(["PAY_PER_REQUEST", "PROVISIONED"], var.billing_mode), var.billing_mode == null)
    error_message = "billing_mode debe ser PAY_PER_REQUEST o PROVISIONED."
  }
}

variable "read_capacity" {
  description = "Capacidad de lectura aprovisionada. Solo se aplica cuando billing_mode es PROVISIONED."
  type        = number
  default     = null

  validation {
    condition     = try(var.read_capacity >= 1, var.read_capacity == null)
    error_message = "read_capacity debe ser mayor o igual que 1."
  }
}

variable "write_capacity" {
  description = "Capacidad de escritura aprovisionada. Solo se aplica cuando billing_mode es PROVISIONED."
  type        = number
  default     = null

  validation {
    condition     = try(var.write_capacity >= 1, var.write_capacity == null)
    error_message = "write_capacity debe ser mayor o igual que 1."
  }
}

variable "hash_key" {
  description = "Nombre de la clave de partición de la tabla. El valor por defecto efectivo es orderId."
  type        = string
  default     = null
}

variable "range_key" {
  description = "Clave de ordenación opcional de la tabla. El modelo de órdenes no la necesita por defecto."
  type        = string
  default     = null
}

variable "attributes" {
  description = "Definiciones opcionales de atributos clave. Solo se materializan los atributos usados por la tabla o sus índices."
  type = list(object({
    name = string
    type = string
  }))
  default = null

  validation {
    condition = try(
      alltrue([
        for attribute in var.attributes :
        length(trimspace(attribute.name)) > 0 && contains(["S", "N", "B"], attribute.type)
      ]) &&
      length(distinct([for attribute in var.attributes : attribute.name])) == length(var.attributes),
      var.attributes == null
    )
    error_message = "Cada atributo debe tener nombre único, no vacío, y tipo S, N o B."
  }
}

variable "global_secondary_indexes" {
  description = "Índices secundarios globales opcionales. Si se omite, se crea customerId-createdAt-index."
  type = list(object({
    name               = string
    hash_key           = string
    range_key          = optional(string)
    projection_type    = optional(string, "ALL")
    non_key_attributes = optional(list(string))
    read_capacity      = optional(number)
    write_capacity     = optional(number)
  }))
  default = null

  validation {
    condition = try(
      length(distinct([for index in var.global_secondary_indexes : index.name])) == length(var.global_secondary_indexes) &&
      alltrue([
        for index in var.global_secondary_indexes :
        contains(["ALL", "KEYS_ONLY", "INCLUDE"], index.projection_type) &&
        (index.projection_type != "INCLUDE" || length(coalesce(index.non_key_attributes, [])) > 0)
      ]),
      var.global_secondary_indexes == null
    )
    error_message = "Los índices deben tener nombres únicos, una proyección válida y atributos incluidos cuando la proyección es INCLUDE."
  }
}

variable "order_id_attribute_name" {
  description = "Nombre del atributo que identifica de forma única cada orden."
  type        = string
  default     = null
}

variable "customer_id_attribute_name" {
  description = "Nombre del atributo que identifica al cliente propietario de la orden."
  type        = string
  default     = null
}

variable "created_at_attribute_name" {
  description = "Nombre del atributo de fecha de creación usado para ordenar las consultas por cliente."
  type        = string
  default     = null
}

variable "global_secondary_index_name" {
  description = "Nombre del índice que permite consultar las órdenes de un cliente por fecha de creación."
  type        = string
  default     = null
}

variable "gsi_name" {
  description = "Alias opcional para el nombre del índice secundario global."
  type        = string
  default     = null
}

variable "gsi_hash_key" {
  description = "Alias opcional para la clave de partición del índice secundario global."
  type        = string
  default     = null
}

variable "gsi_range_key" {
  description = "Alias opcional para la clave de ordenación del índice secundario global."
  type        = string
  default     = null
}

variable "gsi_projection_type" {
  description = "Tipo de proyección del índice por defecto: ALL, KEYS_ONLY o INCLUDE."
  type        = string
  default     = null

  validation {
    condition     = try(contains(["ALL", "KEYS_ONLY", "INCLUDE"], var.gsi_projection_type), var.gsi_projection_type == null)
    error_message = "gsi_projection_type debe ser ALL, KEYS_ONLY o INCLUDE."
  }
}

variable "gsi_non_key_attributes" {
  description = "Atributos adicionales proyectados cuando gsi_projection_type es INCLUDE."
  type        = list(string)
  default     = null
}

variable "point_in_time_recovery_enabled" {
  description = "Habilita la recuperación a un punto en el tiempo para proteger la tabla contra escrituras o borrados accidentales."
  type        = bool
  default     = null
}

variable "enable_point_in_time_recovery" {
  description = "Alias opcional para habilitar o deshabilitar PITR."
  type        = bool
  default     = null
}

variable "enable_pitr" {
  description = "Alias corto opcional para habilitar o deshabilitar PITR."
  type        = bool
  default     = null
}

variable "deletion_protection_enabled" {
  description = "Impide eliminar la tabla mediante una operación accidental de Terraform o de la API."
  type        = bool
  default     = null
}

variable "enable_deletion_protection" {
  description = "Alias opcional para configurar la protección contra eliminación."
  type        = bool
  default     = null
}

variable "server_side_encryption_enabled" {
  description = "Habilita el bloque de cifrado del lado del servidor. Si es falso, DynamoDB conserva su cifrado administrado."
  type        = bool
  default     = null
}

variable "kms_key_arn" {
  description = "ARN opcional de una clave KMS administrada por el cliente para cifrar la tabla."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas de negocio o de gobierno que se combinan con las etiquetas obligatorias del módulo."
  type        = map(string)
  default     = null
}

variable "additional_tags" {
  description = "Etiquetas adicionales que el entorno desea agregar sin reemplazar el mapa principal de etiquetas."
  type        = map(string)
  default     = null
}

variable "access_policy_name" {
  description = "Nombre opcional de la política IAM. Si se omite, se deriva del nombre de la tabla."
  type        = string
  default     = null

  validation {
    condition = try(
      length(var.access_policy_name) >= 1 &&
      length(var.access_policy_name) <= 128 &&
      can(regex("^[A-Za-z0-9_+=,.@-]+$", var.access_policy_name)),
      var.access_policy_name == null
    )
    error_message = "El nombre de la política IAM debe tener entre 1 y 128 caracteres y usar caracteres válidos de IAM."
  }
}

variable "policy_name" {
  description = "Alias opcional para el nombre de la política IAM."
  type        = string
  default     = null
}

variable "iam_policy_name" {
  description = "Alias opcional para el nombre de la política IAM."
  type        = string
  default     = null
}

variable "access_policy_path" {
  description = "Ruta IAM opcional para organizar la política dentro de la cuenta."
  type        = string
  default     = null
}

variable "policy_path" {
  description = "Alias opcional para la ruta de la política IAM."
  type        = string
  default     = null
}

variable "access_policy_description" {
  description = "Descripción opcional de la política de acceso a la tabla."
  type        = string
  default     = null
}

variable "policy_description" {
  description = "Alias opcional para la descripción de la política IAM."
  type        = string
  default     = null
}

variable "allowed_actions" {
  description = "Acciones DynamoDB permitidas para la aplicación. La lista no incluye Scan ni operaciones administrativas."
  type        = list(string)
  default     = null
}

variable "allowed_dynamodb_actions" {
  description = "Alias opcional para la lista de acciones DynamoDB permitidas."
  type        = list(string)
  default     = null
}

variable "dynamodb_actions" {
  description = "Alias opcional para la lista de acciones DynamoDB permitidas."
  type        = list(string)
  default     = null
}

// === ARCHIVO: infra/modules/orders_table/main.tf ===
# La tabla se modela con orderId como clave de partición. El índice por cliente y
# fecha permite recuperar el historial sin ejecutar Scan sobre toda la tabla.

locals {
  environment = coalesce(var.environment, "dev")

  generated_table_name = var.name_prefix != null ? "${var.name_prefix}-orders" : (
    var.project_name != null ? "${var.project_name}-${local.environment}" : "orders-${local.environment}"
  )

  table_name = coalesce(
    var.table_name,
    var.orders_table_name,
    var.dynamodb_table_name,
    local.generated_table_name
  )

  billing_mode  = coalesce(var.billing_mode, "PAY_PER_REQUEST")
  read_capacity = coalesce(var.read_capacity, 5)
  write_capacity = coalesce(
    var.write_capacity,
    5
  )

  order_id_attribute_name = coalesce(
    var.order_id_attribute_name,
    var.hash_key,
    "orderId"
  )

  customer_id_attribute_name = coalesce(
    var.customer_id_attribute_name,
    var.gsi_hash_key,
    "customerId"
  )

  created_at_attribute_name = coalesce(
    var.created_at_attribute_name,
    var.gsi_range_key,
    "createdAt"
  )

  global_secondary_index_name = coalesce(
    var.global_secondary_index_name,
    var.gsi_name,
    "${local.customer_id_attribute_name}-${local.created_at_attribute_name}-index"
  )

  gsi_projection_type = coalesce(
    var.gsi_projection_type,
    "ALL"
  )

  gsi_non_key_attributes = coalesce(
    var.gsi_non_key_attributes,
    []
  )

  point_in_time_recovery_enabled = coalesce(
    var.enable_pitr,
    var.enable_point_in_time_recovery,
    var.point_in_time_recovery_enabled,
    true
  )

  deletion_protection_enabled = coalesce(
    var.enable_deletion_protection,
    var.deletion_protection_enabled,
    true
  )

  server_side_encryption_enabled = coalesce(
    var.server_side_encryption_enabled,
    true
  )

  default_global_secondary_indexes = [
    {
      name               = local.global_secondary_index_name
      hash_key           = local.customer_id_attribute_name
      range_key          = local.created_at_attribute_name
      projection_type    = local.gsi_projection_type
      non_key_attributes = local.gsi_non_key_attributes
      read_capacity      = local.read_capacity
      write_capacity     = local.write_capacity
    }
  ]

  global_secondary_indexes = var.global_secondary_indexes == null ? local.default_global_secondary_indexes : [
    for index in var.global_secondary_indexes : {
      name               = index.name
      hash_key           = index.hash_key
      range_key          = index.range_key
      projection_type    = coalesce(index.projection_type, "ALL")
      non_key_attributes = coalesce(index.non_key_attributes, [])
      read_capacity      = coalesce(index.read_capacity, local.read_capacity)
      write_capacity     = coalesce(index.write_capacity, local.write_capacity)
    }
  ]

  gsi_names = [
    for index in local.global_secondary_indexes : index.name
  ]

  primary_gsi_name = length(local.gsi_names) > 0 ? local.gsi_names[0] : null

  gsi_key_attributes = distinct(flatten([
    for index in local.global_secondary_indexes :
    compact([index.hash_key, index.range_key])
  ]))

  table_key_attributes = compact([
    local.order_id_attribute_name,
    var.range_key
  ])

  required_key_attributes = distinct(concat(
    local.table_key_attributes,
    local.gsi_key_attributes
  ))

  default_attribute_types = {
    for attribute_name in local.required_key_attributes :
    attribute_name => "S"
  }

  custom_attribute_types = var.attributes == null ? {} : {
    for attribute in var.attributes :
    attribute.name => attribute.type
    if contains(local.required_key_attributes, attribute.name)
  }

  attribute_types = merge(
    local.default_attribute_types,
    local.custom_attribute_types
  )

  project_tags = var.project_name == null ? {} : {
    Project = var.project_name
  }

  common_tags = merge(
    coalesce(var.tags, {}),
    coalesce(var.additional_tags, {}),
    local.project_tags,
    {
      Name        = local.table_name
      Environment = local.environment
      ManagedBy   = "Terraform"
      Component   = "orders-table"
    }
  )
}

resource "aws_dynamodb_table" "orders" {
  name         = local.table_name
  billing_mode = local.billing_mode
  hash_key     = local.order_id_attribute_name
  range_key    = var.range_key

  read_capacity = local.billing_mode == "PROVISIONED" ? local.read_capacity : null
  write_capacity = (
    local.billing_mode == "PROVISIONED" ? local.write_capacity : null
  )

  deletion_protection_enabled = local.deletion_protection_enabled

  dynamic "attribute" {
    for_each = local.attribute_types

    content {
      name = attribute.key
      type = attribute.value
    }
  }

  dynamic "global_secondary_index" {
    for_each = local.global_secondary_indexes

    content {
      name               = global_secondary_index.value.name
      hash_key           = global_secondary_index.value.hash_key
      range_key          = global_secondary_index.value.range_key
      projection_type    = global_secondary_index.value.projection_type
      non_key_attributes = global_secondary_index.value.projection_type == "INCLUDE" ? global_secondary_index.value.non_key_attributes : null

      read_capacity = (
        local.billing_mode == "PROVISIONED" ? global_secondary_index.value.read_capacity : null
      )

      write_capacity = (
        local.billing_mode == "PROVISIONED" ? global_secondary_index.value.write_capacity : null
      )
    }
  }

  point_in_time_recovery {
    enabled = local.point_in_time_recovery_enabled
  }

  dynamic "server_side_encryption" {
    for_each = local.server_side_encryption_enabled ? [1] : []

    content {
      enabled     = true
      kms_key_arn = var.kms_key_arn
    }
  }

  tags = local.common_tags

  lifecycle {
    precondition {
      condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", local.table_name))
      error_message = "El nombre efectivo de la tabla no cumple las reglas de DynamoDB."
    }

    precondition {
      condition     = var.range_key == null || var.range_key != local.order_id_attribute_name
      error_message = "La clave de ordenación de la tabla debe ser diferente de su clave de partición."
    }

    precondition {
      condition = (
        length(distinct(local.gsi_names)) == length(local.gsi_names) &&
        alltrue([
          for index in local.global_secondary_indexes :
          contains(["ALL", "KEYS_ONLY", "INCLUDE"], index.projection_type)
        ])
      )
      error_message = "Los índices secundarios globales deben tener nombres únicos y proyecciones válidas."
    }

    precondition {
      condition = alltrue([
        for index in local.global_secondary_indexes :
        index.projection_type != "INCLUDE" || length(index.non_key_attributes) > 0
      ])
      error_message = "Un índice con proyección INCLUDE debe declarar al menos un atributo no clave."
    }

    precondition {
      condition = alltrue([
        for index in local.global_secondary_indexes :
        index.range_key == null || index.hash_key != index.range_key
      ])
      error_message = "La clave de partición y la clave de ordenación de un índice deben ser diferentes."
    }

    precondition {
      condition = local.billing_mode == "PAY_PER_REQUEST" || (
        local.read_capacity > 0 &&
        local.write_capacity > 0 &&
        alltrue([
          for index in local.global_secondary_indexes :
          index.read_capacity > 0 && index.write_capacity > 0
        ])
      )
      error_message = "El modo PROVISIONED requiere capacidad positiva para la tabla y todos sus índices."
    }

    precondition {
      condition     = local.server_side_encryption_enabled || var.kms_key_arn == null
      error_message = "No se puede asociar una clave KMS cuando el bloque de cifrado administrado está deshabilitado."
    }
  }
}

// === ARCHIVO: infra/modules/orders_table/access_policy.tf ===
# Política de mínimo privilegio para la API. Se limita a operaciones de datos sobre
# la tabla y sus índices: no incluye Scan, administración de tablas ni permisos IAM.

locals {
  default_allowed_actions = [
    "dynamodb:BatchGetItem",
    "dynamodb:BatchWriteItem",
    "dynamodb:ConditionCheckItem",
    "dynamodb:DeleteItem",
    "dynamodb:DescribeTable",
    "dynamodb:GetItem",
    "dynamodb:PutItem",
    "dynamodb:Query",
    "dynamodb:UpdateItem"
  ]

  allowed_actions = coalesce(
    var.dynamodb_actions,
    var.allowed_dynamodb_actions,
    var.allowed_actions,
    local.default_allowed_actions
  )

  access_policy_name = substr(
    coalesce(
      var.access_policy_name,
      var.policy_name,
      var.iam_policy_name,
      "${local.table_name}-dynamodb-access"
    ),
    0,
    128
  )

  access_policy_path = coalesce(
    var.access_policy_path,
    var.policy_path,
    "/"
  )

  access_policy_description = coalesce(
    var.access_policy_description,
    var.policy_description,
    "Permite a la API consultar y modificar órdenes sin Scan ni permisos administrativos."
  )

  table_and_index_arns = distinct(concat(
    [aws_dynamodb_table.orders.arn],
    [
      for index_name in local.gsi_names :
      "${aws_dynamodb_table.orders.arn}/index/${index_name}"
    ]
  ))
}

data "aws_iam_policy_document" "orders_table_access" {
  statement {
    sid    = "OrdersTableAndIndexDataAccess"
    effect = "Allow"

    actions = local.allowed_actions

    resources = local.table_and_index_arns
  }
}

resource "aws_iam_policy" "orders_table_access" {
  name        = local.access_policy_name
  path        = local.access_policy_path
  description = local.access_policy_description
  policy      = data.aws_iam_policy_document.orders_table_access.json

  tags = local.common_tags

  lifecycle {
    precondition {
      condition = (
        length(local.allowed_actions) > 0 &&
        length(setsubtract(local.allowed_actions, local.default_allowed_actions)) == 0
      )
      error_message = "La política solo admite acciones de datos explícitamente permitidas; Scan y acciones administrativas están excluidas."
    }

    precondition {
      condition = (
        length(local.access_policy_name) >= 1 &&
        length(local.access_policy_name) <= 128 &&
        can(regex("^[A-Za-z0-9_+=,.@-]+$", local.access_policy_name))
      )
      error_message = "El nombre efectivo de la política IAM no es válido."
    }
  }
}

// === ARCHIVO: infra/modules/orders_table/outputs.tf ===
# Salidas consumibles por la configuración raíz y por el componente que ejecute la
# API. No se exponen credenciales, endpoints privados ni material sensible.

output "table_name" {
  description = "Nombre físico de la tabla DynamoDB de órdenes."
  value       = aws_dynamodb_table.orders.name
}

output "orders_table_name" {
  description = "Alias del nombre de la tabla para consumidores que usan la convención orders_table_name."
  value       = aws_dynamodb_table.orders.name
}

output "table_id" {
  description = "Identificador interno de la tabla, equivalente a su nombre en DynamoDB."
  value       = aws_dynamodb_table.orders.id
}

output "table_arn" {
  description = "ARN de la tabla, útil para adjuntar políticas o configurar permisos de ejecución."
  value       = aws_dynamodb_table.orders.arn
}

output "orders_table_arn" {
  description = "Alias del ARN de la tabla para consumidores que usan la convención orders_table_arn."
  value       = aws_dynamodb_table.orders.arn
}

output "global_secondary_index_name" {
  description = "Nombre del índice principal para consultar órdenes por cliente y fecha de creación."
  value       = local.primary_gsi_name
}

output "gsi_name" {
  description = "Alias del nombre del índice principal para simplificar su consumo desde otros módulos."
  value       = local.primary_gsi_name
}

output "global_secondary_index_names" {
  description = "Lista de todos los índices secundarios globales configurados en la tabla."
  value       = local.gsi_names
}

output "global_secondary_index_arn" {
  description = "ARN del índice principal, requerido para conceder consultas Query sobre ese índice."
  value = (
    local.primary_gsi_name == null ? null :
    "${aws_dynamodb_table.orders.arn}/index/${local.primary_gsi_name}"
  )
}

output "global_secondary_index_arns" {
  description = "ARNs de todos los índices secundarios globales configurados."
  value = [
    for index_name in local.gsi_names :
    "${aws_dynamodb_table.orders.arn}/index/${index_name}"
  ]
}

output "access_policy_name" {
  description = "Nombre de la política IAM de acceso a datos creada para la tabla."
  value       = aws_iam_policy.orders_table_access.name
}

output "access_policy_arn" {
  description = "ARN de la política IAM que puede adjuntarse al rol de ejecución de la API."
  value       = aws_iam_policy.orders_table_access.arn
}

output "billing_mode" {
  description = "Modo de facturación efectivo de la tabla."
  value       = aws_dynamodb_table.orders.billing_mode
}

output "environment" {
  description = "Entorno efectivo asociado a la tabla."
  value       = local.environment
}

output "point_in_time_recovery_enabled" {
  description = "Indica si la recuperación a un punto en el tiempo quedó habilitada."
  value       = local.point_in_time_recovery_enabled
}

output "deletion_protection_enabled" {
  description = "Indica si la tabla quedó protegida contra eliminación accidental."
  value       = local.deletion_protection_enabled
}

// === ARCHIVO: infra/variables.tf ===
variable "aws_region" {
  description = "Región de AWS donde se despliegan la tabla de órdenes y la política de acceso."
  type        = string
  default     = "us-east-1"

  validation {
    condition     = can(regex("^[a-z]{2}(-gov)?-[a-z]+-[0-9]$", var.aws_region))
    error_message = "aws_region debe ser un identificador de región válido, por ejemplo us-east-1 o eu-west-1."
  }
}

variable "environment" {
  description = "Entorno de despliegue. Controla el nombrado, las etiquetas y los valores de protección aplicados."
  type        = string
  default     = "dev"

  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment debe ser dev, staging o prod."
  }
}

variable "project_name" {
  description = "Nombre corto del proyecto usado para componer nombres y etiquetas de los recursos."
  type        = string
  default     = "orders-api"

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{2,31}$", var.project_name))
    error_message = "project_name debe tener entre 3 y 32 caracteres, comenzar con una letra y usar solo minúsculas, números o guiones."
  }
}

variable "table_name" {
  description = "Nombre base de la tabla DynamoDB que almacena las órdenes."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe cumplir las reglas de nombres de DynamoDB: entre 3 y 255 caracteres alfanuméricos, punto, guion o guion bajo."
  }
}

variable "billing_mode" {
  description = "Modo de facturación de la tabla. PAY_PER_REQUEST evita aprovisionar capacidad para el CRUD."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = contains(["PAY_PER_REQUEST", "PROVISIONED"], var.billing_mode)
    error_message = "billing_mode debe ser PAY_PER_REQUEST o PROVISIONED."
  }
}

variable "order_id_attribute_name" {
  description = "Nombre del atributo que identifica de forma única cada orden y actúa como clave HASH."
  type        = string
  default     = "orderId"
}

variable "customer_id_attribute_name" {
  description = "Nombre del atributo del cliente utilizado como clave HASH del índice secundario."
  type        = string
  default     = "customerId"
}

variable "created_at_attribute_name" {
  description = "Nombre del atributo de fecha de creación utilizado como clave RANGE del índice secundario."
  type        = string
  default     = "createdAt"
}

variable "customer_created_at_index_name" {
  description = "Nombre del GSI que permite consultar las órdenes de un cliente ordenadas por fecha."
  type        = string
  default     = "customerId-createdAt-index"
}

variable "point_in_time_recovery_enabled" {
  description = "Habilita la recuperación a un punto en el tiempo para proteger las órdenes ante escrituras o borrados accidentales."
  type        = bool
  default     = true
}

variable "deletion_protection_enabled" {
  description = "Impide eliminar la tabla mediante la API de DynamoDB mientras la protección esté activa."
  type        = bool
  default     = false
}

variable "kms_key_arn" {
  description = "ARN opcional de una clave KMS administrada por el cliente para cifrar la tabla; null usa cifrado administrado por AWS."
  type        = string
  default     = null

  validation {
    condition     = var.kms_key_arn == null || can(regex("^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key/.+", var.kms_key_arn))
    error_message = "kms_key_arn debe ser null o un ARN válido de una clave KMS."
  }
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias de proyecto y entorno."
  type        = map(string)
  default     = {}
}

variable "access_policy_name" {
  description = "Nombre de la política IAM que concede acceso de datos a la tabla y a su índice."
  type        = string
  default     = "orders-dynamodb-data-access"
}

variable "access_role_names" {
  description = "Roles IAM existentes a los que se adjunta la política; normalmente incluye el rol de ejecución de la API."
  type        = list(string)
  default     = []
}

variable "iam_path" {
  description = "Ruta IAM utilizada para organizar la política de acceso dentro de la cuenta."
  type        = string
  default     = "/"

  validation {
    condition     = startswith(var.iam_path, "/") && endswith(var.iam_path, "/")
    error_message = "iam_path debe comenzar y terminar con una barra diagonal."
  }
}

variable "allowed_dynamodb_actions" {
  description = "Acciones de datos permitidas para la API. La lista excluye Scan, comodines y operaciones administrativas."
  type        = list(string)
  default = [
    "dynamodb:GetItem",
    "dynamodb:PutItem",
    "dynamodb:UpdateItem",
    "dynamodb:DeleteItem",
    "dynamodb:Query",
    "dynamodb:BatchGetItem",
    "dynamodb:BatchWriteItem",
    "dynamodb:ConditionCheckItem",
    "dynamodb:DescribeTable"
  ]

  validation {
    condition = length(var.allowed_dynamodb_actions) > 0 && alltrue([
      for action in var.allowed_dynamodb_actions : contains([
        "dynamodb:GetItem",
        "dynamodb:PutItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem",
        "dynamodb:Query",
        "dynamodb:BatchGetItem",
        "dynamodb:BatchWriteItem",
        "dynamodb:ConditionCheckItem",
        "dynamodb:DescribeTable"
      ], action)
    ])
    error_message = "Solo se permiten acciones de datos del CRUD y Query; no se admiten Scan, comodines ni permisos administrativos."
  }
}

variable "permissions_boundary_arn" {
  description = "ARN opcional del permissions boundary que deben respetar los roles consumidores de la política."
  type        = string
  default     = null

  validation {
    condition     = var.permissions_boundary_arn == null || can(regex("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:policy/.+", var.permissions_boundary_arn))
    error_message = "permissions_boundary_arn debe ser null o un ARN válido de política IAM."
  }
}

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
# Configuración del ambiente de desarrollo para la infraestructura de órdenes.
# Desde la raíz del componente se puede validar con:
# terraform plan -var-file="environments/dev/terraform.tfvars"

aws_region  = "us-east-1"
environment = "dev"
project_name = "orders-api"

# El nombre incluye el ambiente para aislar los datos de desarrollo de otros
# despliegues dentro de la misma cuenta de AWS.
table_name   = "orders-dev"
billing_mode = "PAY_PER_REQUEST"

# Contrato del modelo de datos consumido por la API:
# orderId identifica cada orden y el índice permite consultar las órdenes de un
# cliente ordenadas por fecha de creación.
order_id_attribute_name         = "orderId"
customer_id_attribute_name      = "customerId"
created_at_attribute_name       = "createdAt"
customer_created_at_index_name  = "customerId-createdAt-index"

# En desarrollo se conserva la recuperación a un punto en el tiempo para poder
# restaurar datos ante escrituras o eliminaciones accidentales. La protección
# contra eliminación se desactiva para permitir recrear el ambiente sin pasos
# manuales adicionales.
point_in_time_recovery_enabled = true
deletion_protection_enabled    = false

# Al omitir una clave KMS administrada por el cliente, DynamoDB mantiene su
# cifrado administrado por AWS sin costo adicional de administración.
kms_key_arn = null

tags = {
  Application = "orders-api"
  Environment = "dev"
  ManagedBy   = "Terraform"
  Domain      = "orders"
  CostCenter  = "engineering"
}

# La política generada contiene únicamente operaciones de datos sobre la tabla
# y su índice. Se excluyen Scan y las operaciones administrativas de DynamoDB.
access_policy_name = "orders-dynamodb-data-access-dev"
iam_path           = "/"

allowed_dynamodb_actions = [
  "dynamodb:GetItem",
  "dynamodb:PutItem",
  "dynamodb:UpdateItem",
  "dynamodb:DeleteItem",
  "dynamodb:Query",
  "dynamodb:BatchGetItem",
  "dynamodb:BatchWriteItem"
]

# Los roles de ejecución se asignan cuando la API despliegue su infraestructura.
# No se incluyen credenciales, ARN de cuentas ni roles compartidos en este archivo.
access_role_names         = []
permissions_boundary_arn  = null

// === ARCHIVO: infra/main.tf ===
# Composición de la infraestructura del entorno. Las versiones del proveedor se
# fijan en versions.tf y la configuración del provider en providers.tf; este
# archivo solo conecta las entradas públicas con el módulo reutilizable.

module "orders_table" {
  source = "./modules/orders_table"

  # Identidad del entorno y nombre físico de la tabla.
  environment  = var.environment
  project_name = var.project_name
  table_name   = var.table_name

  # Capacidad bajo demanda: DynamoDB administra el aprovisionamiento y mantiene
  # la disponibilidad multi-AZ sin que la configuración calcule capacidad.
  billing_mode = var.billing_mode

  # Modelo de acceso: una orden se obtiene por orderId y las órdenes de un
  # cliente se consultan por el índice customerId-createdAt-index.
  order_id_attribute_name     = var.order_id_attribute_name
  customer_id_attribute_name  = var.customer_id_attribute_name
  created_at_attribute_name   = var.created_at_attribute_name
  global_secondary_index_name = var.customer_created_at_index_name

  # Protección de datos y gobierno de costos por entorno.
  point_in_time_recovery_enabled = var.point_in_time_recovery_enabled
  deletion_protection_enabled    = var.deletion_protection_enabled
  kms_key_arn                    = var.kms_key_arn
  tags                           = var.tags

  # Acceso de datos de la API: la política se limita a la tabla y sus índices,
  # sin Scan ni operaciones administrativas sobre DynamoDB.
  access_policy_name = var.access_policy_name
  access_policy_path = var.iam_path
  allowed_actions    = var.allowed_dynamodb_actions
}

// === ARCHIVO: infra/outputs.tf ===
# Salidas públicas de la configuración raíz. Permiten que el despliegue de la
# API reciba el destino de los datos y los permisos sin exponer credenciales.

output "orders_table_name" {
  description = "Nombre físico de la tabla DynamoDB donde se almacenan las órdenes."
  value       = module.orders_table.table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla de órdenes, útil para políticas y observabilidad."
  value       = module.orders_table.table_arn
}

output "orders_table_id" {
  description = "Identificador de la tabla de órdenes entregado por DynamoDB."
  value       = module.orders_table.table_id
}

output "customer_created_at_index_name" {
  description = "Nombre del índice para consultar las órdenes de un cliente por fecha de creación."
  value       = module.orders_table.global_secondary_index_name
}

output "customer_created_at_index_arn" {
  description = "ARN del índice de consulta por cliente y fecha de creación."
  value       = module.orders_table.global_secondary_index_arn
}

output "dynamodb_access_policy_name" {
  description = "Nombre de la política IAM de acceso a datos para la API."
  value       = module.orders_table.access_policy_name
}

output "dynamodb_access_policy_arn" {
  description = "ARN de la política IAM que debe adjuntarse al rol de ejecución de la API."
  value       = module.orders_table.access_policy_arn
}

output "orders_table_billing_mode" {
  description = "Modo de capacidad efectivo de la tabla de órdenes."
  value       = module.orders_table.billing_mode
}

output "orders_table_environment" {
  description = "Entorno efectivo en el que se desplegó la tabla."
  value       = module.orders_table.environment
}

output "orders_table_point_in_time_recovery_enabled" {
  description = "Indica si la tabla tiene habilitada la recuperación a un punto en el tiempo."
  value       = module.orders_table.point_in_time_recovery_enabled
}

output "orders_table_deletion_protection_enabled" {
  description = "Indica si la tabla está protegida contra eliminación accidental."
  value       = module.orders_table.deletion_protection_enabled
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "app-items" "id"

```
