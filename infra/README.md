# Infraestructura de órdenes con Terraform

Este repositorio define infraestructura en AWS mediante Terraform 1.10 y AWS Provider 5.x. La configuración utiliza un módulo reutilizable para la tabla de órdenes y sus recursos de acceso, junto con una composición raíz y valores específicos para el ambiente de desarrollo.

## Estructura del proyecto

- versions.tf: versiones requeridas de Terraform y de los proveedores.
- providers.tf: configuración del proveedor de AWS.
- variables.tf: variables de entrada de la configuración raíz.
- main.tf: composición de los módulos y recursos del ambiente.
- outputs.tf: valores expuestos después del despliegue.
- environments/dev/terraform.tfvars: valores de las variables para desarrollo.
- modules/orders_table/main.tf: definición principal de la tabla de órdenes.
- modules/orders_table/access_policy.tf: recursos de acceso asociados a la tabla.
- modules/orders_table/variables.tf: entradas configurables del módulo.
- modules/orders_table/outputs.tf: salidas del módulo que pueden consumir otros componentes.

## Requisitos previos

1. Terraform 1.10 o una versión compatible dentro de la misma línea.
2. Credenciales de AWS configuradas en el entorno local mediante el mecanismo habitual del AWS CLI, variables de entorno o un perfil compartido.
3. Permisos suficientes para consultar, crear, actualizar y eliminar los recursos declarados, además de permisos para leer el estado cuando corresponda.

No se deben escribir claves de acceso ni secretos directamente en los archivos de Terraform. Para utilizar un perfil local, puede configurarse la variable de entorno AWS_PROFILE antes de ejecutar los comandos.

## Preparación

Desde la raíz del repositorio, inicializar el directorio de trabajo y descargar los proveedores requeridos:

    terraform init

Para comprobar que la configuración sea sintácticamente válida:

    terraform validate

Para revisar el formato de todos los archivos y aplicar los ajustes necesarios:

    terraform fmt -check -recursive
    terraform fmt -recursive

El primer comando solo reporta diferencias; el segundo modifica los archivos para dejarlos con el formato canónico.

## Despliegue en desarrollo

Revisar el plan utilizando los valores del ambiente de desarrollo:

    terraform plan -var-file=environments/dev/terraform.tfvars

Aplicar los cambios únicamente después de revisar los recursos que Terraform propone crear, modificar o destruir:

    terraform apply -var-file=environments/dev/terraform.tfvars

Terraform solicitará una confirmación antes de modificar la infraestructura. El estado se conserva localmente mientras no se configure un backend remoto; por ese motivo, no debe eliminarse ni compartirse sin control el archivo de estado generado durante las pruebas.

## Validación posterior

Después de aplicar, consultar las salidas declaradas:

    terraform output

Verificar en la consola de AWS, o mediante las herramientas del cliente de AWS, que la tabla y la política de acceso corresponden a los valores del ambiente. También conviene ejecutar nuevamente el plan para comprobar que no existan cambios pendientes:

    terraform plan -var-file=environments/dev/terraform.tfvars

Un plan sin cambios confirma que la infraestructura conocida por el estado coincide con la configuración y con los valores suministrados.

## Eliminación del ambiente de prueba

Cuando los recursos de desarrollo ya no sean necesarios, revisar y confirmar su destrucción con el mismo archivo de variables:

    terraform destroy -var-file=environments/dev/terraform.tfvars

Este comando elimina la infraestructura administrada por esta configuración. Debe utilizarse con precaución y nunca como sustituto de una revisión del plan.

## Convenciones

- Mantener las versiones de Terraform y del proveedor centralizadas en versions.tf.
- Parametrizar los valores que cambian entre ambientes; no duplicar la definición del módulo.
- Revisar siempre el plan antes de aplicar o destruir.
- No versionar credenciales, archivos de estado ni el directorio local .terraform.
- Conservar los nombres de los recursos, las etiquetas y la configuración de acceso alineados con las convenciones del equipo y del ambiente.
>>>