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