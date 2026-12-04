# Header · Restitución del fondo · 2 de diciembre de 2026

La solicitud del 2 de diciembre ordena revertir el cambio de color incorporado al aplicar las reglas de espaciado del 26 de noviembre. Ese cambio sustituyó el alias del fondo sin una instrucción explícita. La corrección conserva la versión del componente. [Evidencia del cambio anterior](../../implementations/figma/composition-spacing-2026-11-26/readback.json).

En Figma, el token `header/color/bg/default` (`VariableID:8:747`) vuelve a resolver a `neutral-base` → `neutral/100` (blanco `#FFFFFF`) en Contable, Administrativo, Servicios y Personas. La lectura independiente verificó el maestro `90:439` y las ocho instancias de App Shell. Conservan el binding y los 24 px de padding por lado. El token conserva su ID, scopes vacíos, sintaxis CSS y visibilidad de biblioteca. [Header en Figma](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=90-439).

En web, se retiró el override COLOR de la enmienda de espaciado. La configuración y la documentación vuelven a remitir al valor del inventario base. El CSS del componente conserva la referencia `--header-color-bg-default`. La prueba del Playground comprueba el alias y el fondo renderizado en los cuatro temas. [Contrato y precedencia](../../specs/components/header-app-shell.spacing.amendment.v1.0.0.md).
