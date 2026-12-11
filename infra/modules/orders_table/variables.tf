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