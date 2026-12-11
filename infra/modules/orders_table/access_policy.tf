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