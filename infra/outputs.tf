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