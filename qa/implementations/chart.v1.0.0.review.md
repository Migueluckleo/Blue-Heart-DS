# QA · Charts · CHART-001

## Revisión documental

Se cotejaron la [página de origen](https://www.figma.com/design/M7R0yrVYgJYGKB7JvJMd1C/AI-Blueheart-DS-%7C-Area-de-trabajo?node-id=2054-80), las propiedades observadas y los [datos delegados](../../specs/data/chart.v1.0.0.json). Los 89 [tokens](../../specs/tokens/chart.v1.0.0.json) preservan valores, nombres, tipos y aliases por identidad con scopes internos vacíos. La paleta registró contraste sobre blanco y el alcance de esa medición. Las ocho variantes observadas carecen de reacciones Figma. La especificación delega el comportamiento dinámico a Recharts. P-SLOTS, NOT_APPLICABLE por anatomía fija y colecciones de datos tipadas.

## Figma · PASS

La página Charts queda entre Characters y Chat. Tiene el set Chart de ocho variantes, cinco auxiliares, la lámina de datos y el spec nativo. Los auxiliares conservan 30 combinaciones de Legend item, 15 de Tooltip row, tres instancias expuestas en Tooltip, 30 combinaciones de Bar y 15 de Bar horizontal.

Se cotejaron 665 nodos de muestra, 3,051 bindings y 58 instancias auxiliares contra la geometría capturada. Se verificaron los IDs de estilos de texto en 238 textos de esa lectura. Se probaron los ocho cambios de tipo desde una instancia, la persistencia de Title y Subtitle, las booleanas de Subtitle y Legend y el encendido y apagado de las filas opcionales del Tooltip. Las instancias temporales se retiraron.

La dona conecta Legend con Show legend. El segmento y la leyenda de Otros consumen el rol neutro documentado. Se ajustó la sección de la paleta para que contenga toda la lámina. El cotejo posterior de la dona pasó con la corrección. Los 89 tokens IA Blueheart DS Oficial pasaron lectura por colección, tipo, valor, alias, descripción, sintaxis web y scopes vacíos.

[Componentes en Oficial](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=878-168) · [Spec nativo](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=883-39) · [Lectura de QA](../../implementations/figma/charts-2026-11-26/readback.json).

## Web · PASS

Recharts 3.11.1 fijado en package.json y pnpm-lock. El catálogo verifica 53 familias. `pnpm verify` pasó generación, 22 pruebas, TypeScript y compilación Next.js. El manifiesto efectivo contiene 1,705 tokens. Los colores de zona, ejes, textos y series aplican CSS del componente.

La prueba Chrome recorrió ocho tipos, cuatro temas y dimensiones 804, 560 y 320 px. Verificó marcas Recharts, total de dona, vacío, coincidencia serie–leyenda, tooltip por puntero y flechas, tabla con teclado y ausencia de errores JavaScript y de solicitudes HTTP. La demo se movió y renombró antes de abrirla por `file://`. La tabla proporciona los valores exactos cuando el ranking abrevia la cifra o el nombre a anchos reducidos. Los datos de la demo son ficticios. La prueba de teclado cubre la gráfica de barras agrupadas y la tabla. Los datos dinámicos se prueban en HTML y la edición visual en Figma.

[Demo HTML](../../output/qa/charts-2026-11-26/charts-demo.html) · [QA Chrome](../../output/qa/charts-2026-11-26/chrome.json).
