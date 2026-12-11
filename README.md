# Implementación de CRUD de ordenes en DynamoDB

El sistema de gestión de órdenes requiere la implementación de operaciones CRUD sobre una tabla DynamoDB. La API REST expondrá estos servicios. Los órdenes son creados por clientes, actualizados por administradores y consultados por ambos. La tabla DynamoDB debe soportar alta disponibilidad y consistencia eventual. Los órdenes tienen un identificador único, un estado, una fecha de creación y una lista de productos con sus cantidades.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de ordenes sobre DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders_table init -backend=false && terraform validate && terraform -chdir=modules/orders_table validate) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders_table init -backend=false && terraform validate && terraform -chdir=modules/orders_table validate) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración del entorno y creación de la tabla DynamoDB

**Objetivo:** Configurar el entorno de desarrollo y crear la tabla DynamoDB para almacenar los órdenes.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Crear la tabla con la infraestructura Terraform de apoyo; los componentes infra e infra-local no contienen piezas de práctica.
- Implementar OrdersTableSchema en app como contrato verificable de la clave principal, el índice por cliente y el estado operativo de la tabla.
- Comprobar el contrato con descripciones de tablas compatibles e incompatibles, sin exigir credenciales ni una conexión real a AWS.

**Entregable:** Tabla de órdenes activa mediante la infraestructura de apoyo y un contrato ejecutable en app que valida su esquema antes de utilizarla.

<details>
<summary>Pistas de conocimiento</summary>

- Usar Terraform para la configuración de la infraestructura como código.

</details>

### Fase 2: Implementación de la API REST para operaciones CRUD

**Objetivo:** Implementar la API REST que expone las operaciones CRUD sobre la tabla DynamoDB.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Crear los endpoints para crear, leer, actualizar y eliminar órdenes.
- Implementar la lógica de negocio para validar y procesar las operaciones CRUD.

**Entregable:** API REST implementada con endpoints para operaciones CRUD sobre la tabla DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Usar Express para crear la API REST.
- Implementar validaciones y manejo de errores para cada operación CRUD.

</details>

### Fase 3: Pruebas y optimización de la API REST

**Objetivo:** Realizar pruebas unitarias y de integración de la API REST y optimizar su rendimiento.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Implementar ListOrders para validar customerId, limit y cursor, y delegar la lectura en el puerto de repositorio.
- Exponer la consulta con OrderQueryController y mantener los endpoints CRUD implementados en f2.
- Verificar que el adaptador use Query sobre el índice por cliente, nunca Scan, y que propague Limit y el cursor de continuación.
- Ejecutar pruebas unitarias con dobles y pruebas de integración contra DynamoDB local, conservando la evidencia de los casos de error.

**Entregable:** Endpoint GET /orders paginado, respaldado por una consulta DynamoDB acotada y una suite que cubre CRUD, cursores, límites y fallos de infraestructura.

<details>
<summary>Pistas de conocimiento</summary>

- Usar herramientas de testing para escribir las pruebas.
- Analizar los logs y métricas para identificar y resolver cuellos de botella.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es una operación CRUD y cómo se implementa en una API REST?
- **paraQueSirve**: ¿Para qué sirve la tabla DynamoDB en este sistema y cómo se relaciona con la API REST?
- **comoSeUsa**: ¿Cómo se usan las operaciones CRUD en la API REST para gestionar los órdenes?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD en una API REST y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la optimización del rendimiento de la API REST y cómo se toman?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo y creación de la tabla DynamoDB.
- Implementación de la API REST con endpoints para operaciones CRUD.
- Validación y procesamiento correcto de las operaciones CRUD.
- Escrituras de pruebas unitarias y de integración para la API REST.
- Optimización del rendimiento de la API REST.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd app && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders_table init -backend=false && terraform validate && terraform -chdir=modules/orders_table validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
