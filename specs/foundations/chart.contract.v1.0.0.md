---
contract_schema: sdd-project/0.2
contract_id: FOUNDATIONS-CHART-001
name: Charts · Paleta Data Viz y roles de presentación
type: tokens
status: DELEGATED_FOR_BUILD
version: 1.0.0
target_file_key: yZsIpXywybsPDytjolwcP4
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
slot_applicability: NOT_APPLICABLE
source_data_ref: specs/tokens/chart.v1.0.0.json
source_data_digest_sha256: 14a15788b6bdf93ed922fa8805bf05e9ef7258c6b12b5dfb13dbcbdcea272efc
data_refs: [specs/tokens/chart.v1.0.0.json]
dependencies: [FOUNDATIONS-BLUEHEART-VARIABLES-001, FOUNDATIONS-TOKEN-VISIBILITY-001]
---

# Charts · Paleta Data Viz y roles de presentación

Se adopta la paleta del archivo de trabajo mediante [DEC-AI-TECHNICAL-CLOSURE-001](../../registry/DEC-AI-TECHNICAL-CLOSURE-001.md). Los [89 registros delegados](../tokens/chart.v1.0.0.json) conservan los valores observados: 14 primitivos, 15 semánticos y 60 tokens de componente. El semántico de Otros reutiliza la primitiva existente `neutral/500`. Las superficies, tinta, cuadrícula y tipografía reutilizan los semánticos de BlueHeart mediante tokens propios de Chart. La [lectura de origen](../../sources/figma-snapshots/charts-2026-11-26/source-variables.json) conserva IDs, modos y aliases.

## Colores de serie

La asignación es estable por identidad de serie o categoría. Filtrar y reordenar preserva los colores. Usa 1–8 habitualmente y 9–12 para conjuntos mayores. Con más de 12 categorías, agrupa el resto con el rol Otros o presenta una tabla. Para Ingresos y Egresos, usa sus roles financieros y muestra nombre, valores con signo y contexto de línea base. Los roles financieros no cambian el signo recibido. Evita usar colores de estados como identidad de serie. Etiquetas y tabla de datos expresan el contenido además del color.

| Componente | Semántico | Primitivo | RGBA opaco en los cuatro temas | Contraste sobre blanco |
|---|---|---|---|---|
| `chart/color/series/1` | `dataviz-series-1` | `dataviz/blue` | #3A5FF2 | 5.12:1 |
| `chart/color/series/2` | `dataviz-series-2` | `dataviz/orange` | #E86D22 | 3.16:1 |
| `chart/color/series/3` | `dataviz-series-3` | `dataviz/teal` | #11A596 | 3.07:1 |
| `chart/color/series/4` | `dataviz-series-4` | `dataviz/amber` | #E8A317 | 2.17:1 |
| `chart/color/series/5` | `dataviz-series-5` | `dataviz/pink` | #E3639B | 3.22:1 |
| `chart/color/series/6` | `dataviz-series-6` | `dataviz/green` | #2E8B3E | 4.30:1 |
| `chart/color/series/7` | `dataviz-series-7` | `dataviz/violet` | #7B55E0 | 4.98:1 |
| `chart/color/series/8` | `dataviz-series-8` | `dataviz/sky` | #2B9FD8 | 2.98:1 |
| `chart/color/income` | `dataviz-income` | `dataviz/income` | #0D7C5F | 5.17:1 |
| `chart/color/expense` | `dataviz-expense` | `dataviz/expense` | #EF6A45 | 3.08:1 |
| `chart/color/series/9` | `dataviz-series-9` | `dataviz/brown` | #A86428 | 4.65:1 |
| `chart/color/series/10` | `dataviz-series-10` | `dataviz/navy` | #1260A0 | 6.55:1 |
| `chart/color/series/11` | `dataviz-series-11` | `dataviz/lime` | #7A9A0E | 3.25:1 |
| `chart/color/series/12` | `dataviz-series-12` | `dataviz/wine` | #9E2F5C | 6.97:1 |
| `chart/color/series/other` | `dataviz-series-other` | `neutral/500` | #64748B | 4.76:1 |

Los contrastes son cálculos frente a la superficie blanca de la fuente. Los pares por debajo de 3:1 requieren identificación visible o una tabla alternativa. La lámina fuente registra una simulación protán y deután. La tabla de arriba comprueba luminancia frente a blanco, un ensayo distinto de la separación perceptual entre series.

## Consumo

En Figma, las instancias de Chart y los auxiliares transportan bindings locales en `component/chart/*`. Sus scopes vacíos respetan la política Body de los selectores. En web, usa `var(--chart-color-series-1)` y los demás nombres registrados en `codeSyntax.WEB`. Conserva el mismo rol para la marca, su leyenda y su fila de tooltip. Los primitivos usan el prefijo CSS `--primitive-dataviz-` para identificar su capa y evitar colisiones con los semánticos financieros. No reutilices los primitivos directamente desde una gráfica.

El JSON incluye familias Manrope, estilos Regular y SemiBold, altura de línea y tracking. Los roles de layout y borde conservan sus semánticos: padding de gráfica 24, separación 16, gap de encabezado 4, padding de tooltip 12, radio de contenedor 8, radio de barra 4, grosor de línea 2 y cuadrícula 1. Las variables FLOAT de tamaño se consumen en px y los estilos tipográficos conservan las unidades observadas.
