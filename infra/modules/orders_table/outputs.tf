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