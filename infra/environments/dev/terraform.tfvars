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