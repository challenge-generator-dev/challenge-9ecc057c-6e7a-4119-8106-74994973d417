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