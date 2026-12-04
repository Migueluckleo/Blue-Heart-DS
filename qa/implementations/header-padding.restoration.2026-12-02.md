# Header · Padding propio · 2 de diciembre de 2026

El usuario especificó **32 px arriba y a los lados** y **0 px abajo** para el Header. La separación de 32 px tras sus controles la aporta el inset superior de Content en App Shell. El contrato de Header gobierna el padding del componente. [Contrato y datos](../../specs/components/header-app-shell.spacing.amendment.v1.0.0.md).

Figma conserva el fondo blanco y la identidad del componente. El maestro y las ocho instancias de App Shell resuelven 32 px con `header/spacing/container-padding` → `spacing-2xl` → `spacing/32`; el lado inferior usa `header/spacing/none` → `spacing-none` → `spacing/0`. Con controles de 48 px la altura medida es 80 px. Desde el borde inferior de los controles hasta el inicio de Content hay 32 px en las ocho variantes. [Header](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=90-439) · [Lectura de Figma](../../output/qa/header-padding-2026-12-02/figma.json).

En web, CSS mide el padding del contenedor con los dos roles de Header. La prueba de composición compara el final del contenido visible de Header con el inicio de Main y comprueba los cuatro temas. [Prueba de navegador](../../implementations/web/tests/body-playground.browser.mjs).
