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