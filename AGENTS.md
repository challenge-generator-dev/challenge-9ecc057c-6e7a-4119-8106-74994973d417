# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de ordenes en DynamoDB**.

| | |
|---|---|
| Tema | CRUD de ordenes sobre DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal por feature: núcleo de dominio con puertos, casos de uso en servicios, adaptadores HTTP y DynamoDB, y composición de dependencias en la raíz. |
| Tiempo estimado | 8 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- @types/supertest 7.2.1
- express 4.22.3
- tsx 4.23.15
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders_table init -backend=false && terraform validate && terraform -chdir=modules/orders_table validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders_table init -backend=false && terraform validate && terraform -chdir=modules/orders_table validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración del entorno y creación de la tabla DynamoDB**: Tabla de órdenes activa mediante la infraestructura de apoyo y un contrato ejecutable en app que valida su esquema antes de utilizarla.
- **Fase 2 — Implementación de la API REST para operaciones CRUD**: API REST implementada con endpoints para operaciones CRUD sobre la tabla DynamoDB.
- **Fase 3 — Pruebas y optimización de la API REST**: Endpoint GET /orders paginado, respaldado por una consulta DynamoDB acotada y una suite que cubre CRUD, cursores, límites y fallos de infraestructura.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `app/src/orders/core/domain/schema/OrdersTableSchema.ts` — La pieza p1 (Modelado de claves DynamoDB y validación de contratos de infraestructura, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/orders/core/services/OrderService.ts` — La pieza p2 (Casos de uso CRUD, validación de comandos y coordinación mediante puertos, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/orders/adapters/outbound/persistence/DynamoOrderRepository.ts` — La pieza p3 (Adaptación de persistencia DynamoDB, mapeo de registros y traducción de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/orders/adapters/inbound/http/OrderController.ts` — La pieza p4 (Diseño de endpoints Express, validación HTTP y mapeo de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/orders/core/services/ListOrders.ts` — La pieza p5 (Consultas paginadas, validación de cursores y optimización de lecturas, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `app/src/orders/adapters/inbound/http/OrderQueryController.ts` — La pieza p6 (Exposición HTTP de consultas paginadas y tratamiento de errores de borde, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración del entorno y creación de la tabla DynamoDB | Modelado de claves DynamoDB y validación de contratos de infraestructura | `app/src/orders/core/domain/schema/OrdersTableSchema.ts:OrdersTableSchema` | La tabla queda activa con orderId como clave principal y un índice que permite consultar órdenes por cliente y fecha.; El contrato de app acepta una descripción compatible y detecta claves, tipos, índices o estados que impiden usar la tabla. | — | — |
| f2 — Implementación de la API REST para operaciones CRUD | Casos de uso CRUD, validación de comandos y coordinación mediante puertos | `app/src/orders/core/services/OrderService.ts:OrderService` | La API permite crear, consultar, actualizar y eliminar órdenes mediante endpoints REST.; Las entradas inválidas y las órdenes inexistentes producen respuestas HTTP diferenciadas sin invocar operaciones de persistencia indebidas.; El repositorio persiste y recupera órdenes en DynamoDB sin exponer detalles del cliente al núcleo. | — | — |
| f2 — Implementación de la API REST para operaciones CRUD | Adaptación de persistencia DynamoDB, mapeo de registros y traducción de errores | `app/src/orders/adapters/outbound/persistence/DynamoOrderRepository.ts:DynamoOrderRepository` | La API permite crear, consultar, actualizar y eliminar órdenes mediante endpoints REST.; Las entradas inválidas y las órdenes inexistentes producen respuestas HTTP diferenciadas sin invocar operaciones de persistencia indebidas.; El repositorio persiste y recupera órdenes en DynamoDB sin exponer detalles del cliente al núcleo. | — | — |
| f2 — Implementación de la API REST para operaciones CRUD | Diseño de endpoints Express, validación HTTP y mapeo de errores | `app/src/orders/adapters/inbound/http/OrderController.ts:OrderController` | La API permite crear, consultar, actualizar y eliminar órdenes mediante endpoints REST.; Las entradas inválidas y las órdenes inexistentes producen respuestas HTTP diferenciadas sin invocar operaciones de persistencia indebidas.; El repositorio persiste y recupera órdenes en DynamoDB sin exponer detalles del cliente al núcleo. | — | — |
| f3 — Pruebas y optimización de la API REST | Consultas paginadas, validación de cursores y optimización de lecturas | `app/src/orders/core/services/ListOrders.ts:ListOrders` | GET /orders devuelve páginas acotadas por cliente y permite reanudar la consulta sin duplicar elementos.; La lectura utiliza Query sobre el índice previsto y nunca Scan.; La suite cubre cursores inválidos, límites fuera de rango, fallos de DynamoDB y regresión de los endpoints CRUD. | — | — |
| f3 — Pruebas y optimización de la API REST | Exposición HTTP de consultas paginadas y tratamiento de errores de borde | `app/src/orders/adapters/inbound/http/OrderQueryController.ts:OrderQueryController` | GET /orders devuelve páginas acotadas por cliente y permite reanudar la consulta sin duplicar elementos.; La lectura utiliza Query sobre el índice previsto y nunca Scan.; La suite cubre cursores inválidos, límites fuera de rango, fallos de DynamoDB y regresión de los endpoints CRUD. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Archivos que la arquitectura declara (3 de 39)

La propuesta arquitectonica del reto los lista y no llegaron al repo. Crealos con implementacion real, respetando la capa en la que viven:

- [ ] `app/src/acceptance/f1.test.ts`
- [ ] `app/src/acceptance/f2.test.ts`
- [ ] `app/src/acceptance/f3.test.ts`

### Presentes (41)

- `app/package.json`
- `app/tsconfig.json`
- `app/src/orders/core/domain/models/Order.ts`
- `app/src/orders/core/domain/errors/OrderErrors.ts`
- `app/src/orders/core/domain/schema/OrdersTableContract.ts`
- `app/src/orders/core/domain/ports/OrderUseCases.ts`
- `app/src/orders/core/domain/ports/OrderRepository.ts`
- `app/src/orders/core/domain/ports/IdGenerator.ts`
- `app/src/orders/core/domain/schema/OrdersTableSchema.ts`
- `app/src/orders/core/services/OrderService.ts`
- `app/src/orders/adapters/outbound/persistence/DynamoOrderRepository.ts`
- `app/src/orders/adapters/inbound/http/OrderController.ts`
- `app/src/orders/core/services/ListOrders.ts`
- `app/src/orders/adapters/inbound/http/OrderQueryController.ts`
- `app/src/orders/core/domain/ports/Clock.ts`
- `app/src/orders/core/domain/ports/ListOrdersUseCase.ts`
- `app/src/orders/adapters/outbound/persistence/OrderRecord.ts`
- `app/src/orders/adapters/outbound/persistence/DynamoOrdersTableVerifier.ts`
- `app/src/orders/adapters/outbound/system/SystemIdGenerator.ts`
- `app/src/orders/adapters/outbound/system/SystemClock.ts`
- `app/src/orders/adapters/outbound/config/OrdersEnvironment.ts`
- `app/src/orders/adapters/outbound/config/dynamoDbClient.ts`
- `app/src/orders/composition/ordersContainer.ts`
- `app/src/shared/http/errorHandler.ts`
- `app/src/main.ts`
- `app/src/app.ts`
- `app/src/server.ts`
- `infra/README.md`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/modules/orders_table/variables.tf`
- `infra/modules/orders_table/main.tf`
- `infra/modules/orders_table/access_policy.tf`
- `infra/modules/orders_table/outputs.tf`
- `infra/variables.tf`
- `infra/environments/dev/terraform.tfvars`
- `infra/main.tf`
- `infra/outputs.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `app` (presente)
- `app/src` (presente)
- `app/src/orders` (presente)
- `app/src/orders/core` (presente)
- `app/src/orders/core/domain` (presente)
- `app/src/orders/core/domain/models` (presente)
- `app/src/orders/core/domain/errors` (presente)
- `app/src/orders/core/domain/schema` (presente)
- `app/src/orders/core/domain/ports` (presente)
- `app/src/orders/core/services` (presente)
- `app/src/orders/adapters` (presente)
- `app/src/orders/adapters/inbound` (presente)
- `app/src/orders/adapters/inbound/http` (presente)
- `app/src/orders/adapters/outbound` (presente)
- `app/src/orders/adapters/outbound/persistence` (presente)
- `app/src/orders/adapters/outbound/system` (presente)
- `app/src/orders/adapters/outbound/config` (presente)
- `app/src/orders/composition` (presente)
- `app/src/shared` (presente)
- `app/src/shared/http` (presente)
- `app/src/__tests__` (ausente)
- `infra` (presente)
- `infra/modules` (presente)
- `infra/modules/orders_table` (presente)
- `infra/environments` (presente)
- `infra/environments/dev` (presente)
- `infra/.` (ausente)

## Verificacion

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders_table init -backend=false && terraform validate && terraform -chdir=modules/orders_table validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal por feature: núcleo de dominio con puertos, casos de uso en servicios, adaptadores HTTP y DynamoDB, y composición de dependencias en la raíz.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB expuesto por una API REST
- Mision: Persistir y consultar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
