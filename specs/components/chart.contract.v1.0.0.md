---
contract_schema: sdd-project/0.2
contract_id: CHART-001
name: Charts
type: component
status: DELEGATED_FOR_BUILD
version: 1.0.0
figma_page_name: Charts
target_file_key: yZsIpXywybsPDytjolwcP4
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
slot_applicability: NOT_APPLICABLE
source_data_ref: specs/data/chart.v1.0.0.json
source_data_digest_sha256: 886a53dad19c693730013c72e8247301d4d5dc86e613073b526e8c2483e68d55
data_refs: [specs/data/chart.v1.0.0.json, specs/tokens/chart.v1.0.0.json]
dependencies: [FOUNDATIONS-CHART-001]
---

# Charts · CHART-001

[Fuente Figma](https://www.figma.com/design/M7R0yrVYgJYGKB7JvJMd1C/AI-Blueheart-DS-%7C-Area-de-trabajo?node-id=2054-80) · [Datos delegados](../data/chart.v1.0.0.json) · [Paleta y aliases](../foundations/chart.contract.v1.0.0.md).

La familia muestra datos cuantitativos ordenados por periodo, categoría o ranking. El anfitrión aporta los datos, unidades, periodo, filtros y orden. En web usa **Recharts 3.11.1** para cálculo, SVG e interacción, con estilos y variables BlueHeart. [API oficial de Recharts](https://recharts.github.io/en-US/api/).

## Variantes

| type | Uso | Recharts | Geometría de referencia Figma |
|---|---|---|---|
| bar | Comparar valores por periodo o categoría | BarChart con series agrupadas | 560 × 400, plot 256 |
| bar-stacked | Ver composición y total en una unidad común | BarChart + Bar con stackId compartido | 560 × 400, plot 256 |
| composed | Comparar barras y una tendencia compatible, por ejemplo real y presupuesto | ComposedChart con Bar y Line en un eje Y común | 560 × 400, plot 256 |
| line | Ver tendencias o comparar periodos | LineChart, trazo de 2 y marcadores de 8 con anillo de superficie | 560 × 400, plot 256 |
| area | Mostrar la evolución de una magnitud acumulada | AreaChart con área bajo el trazo | 560 × 368, plot 256 |
| donut | Mostrar proporciones de un total | PieChart + Pie, radio interior 64 %, máximo cinco categorías y total al centro | 560 × 312, plot 200 |
| bar-horizontal | Leer rankings y valores al extremo | BarChart con layout vertical y eje X numérico | 560 × 240, plot 128 con cinco filas |
| empty | Informar ausencia de movimientos manteniendo el contexto | Estado local con referencia visual de la cuadrícula | 560 × 368, plot 256 |

Los tamaños son muestras del componente. En React el ancho llena el contenedor y la altura de plot depende de la variante y, en horizontal, de la cantidad de filas. Usa una sola escala y unidades compatibles en cada gráfica cartesiana. Las barras redondean el extremo de datos a 4 px, con gap de 2 px entre barras agrupadas. En pilas, los segmentos interiores quedan rectos. Una dona requiere magnitudes no negativas y total mayor que cero. Agrupa la cantidad excedente o presenta la tabla.

## Anatomía y propiedades

- `Chart` contiene encabezado, leyenda según variante y plot. Propiedades nativas `type`, `Title`, `Subtitle`, `Show subtitle` y `Show legend`; los controles de visibilidad arrancan activos. Usa leyenda para dos o más series. En una serie el título debe nombrarla.
- `Chart / Legend item` ofrece 15 opciones `series` × dos `marker` con `Label` editable. El cuadrado corresponde a barras, área y dona; el segmento a líneas. La etiqueta usa tinta neutra.
- `Chart / Tooltip row` ofrece 15 opciones `series`, con `Label` y `Value` editables. `Chart / Tooltip` expone tres instancias de fila, texto `Header` y las booleanas `Show row 2` y `Show row 3`. Las dos booleanas arrancan activas. Web puede representar tantas series como estén activas en ese punto, con acceso alternativo a los valores.
- `Chart / Bar` ofrece 15 opciones `series` × dos `radius` (`top`, `none`). `Chart / Bar horizontal` ofrece las mismas 15 opciones y redondea el extremo de datos. Las muestras permiten modificar tamaño para representar el dato en Figma.
- P-SLOTS NOT_APPLICABLE. Los hijos son partes de geometría y datos con API acotada. Las instancias auxiliares editables y las colecciones React de datos y series cubren la composición observada.

## Funcionamiento web

Los componentes `ResponsiveContainer`, `CartesianGrid`, `XAxis` y `YAxis` ajustan el plot y expresan su escala. Recharts controla la activación de Tooltip por puntero y su capa de accesibilidad. La tarjeta nombra la gráfica y ofrece una tabla nativa con categorías, series y valores para lectura precisa. El tooltip reutiliza el identificador cromático de cada serie y aplica el formato del valor. Formato inicial `es-MX`, MXN con dos decimales en datos y tooltip, unidades compactas en ejes. Se preservan valores cero y huecos. Filtros, orden, agregación, unidad y resumen corresponden al anfitrión. [ResponsiveContainer](https://recharts.github.io/en-US/api/ResponsiveContainer/) · [Tooltip](https://recharts.github.io/en-US/api/Tooltip/).

Los maestros Figma representan estados de diseño editables. La lectura de origen observó cero reacciones de prototipo en las ocho variantes. El transporte dinámico de datos, teclado y tooltip se comprueba en la demo React.

## Guía semántica normativa

Usa la forma que responda a la pregunta del usuario. Una barra grouped compara, una pila explica un total, una línea muestra evolución, un área expresa magnitud acumulada y una dona representa partes de un total. Para un ranking prioriza nombres y valores visibles. En barras y áreas parte de cero cuando la unidad permite esa base. En series financieras identifica el nombre y signo. [Tipos de Recharts](https://recharts.github.io/en-US/api/).

| Situación | Haz | Evita |
|---|---|---|
| Comparación del mismo indicador | Comparte escala y orden. | Un segundo eje Y. |
| Categorías cambiantes | Conserva el color por identidad. | Reasignar colores cuando se filtra. |
| Sin movimientos | Explica qué periodo o filtro se puede cambiar. | Dibujar datos inexistentes. |
| Lectura precisa | Ofrece serie, valor y tabla alternativa. | Depender exclusivamente del color o del puntero. |

## Aceptación

Valida las ocho variantes, las cinco piezas auxiliares, sus nombres, componentes anidados locales, estilos de texto, variables por modo y scopes. Comprueba que el HTML renderice Recharts, se adapte a varios anchos y permita revisar los valores completos. Compara roles, colores, posiciones de leyenda, tipografía y comportamiento vacío. Registra diferencias observadas y alcance en las evidencias de QA.
