---
contract_schema: sdd-project/0.2
contract_id: BETA-001
name: Beta
type: component
status: DELEGATED_FOR_BUILD
version: 1.0.0
figma_page_name: Beta
target_file_key: yZsIpXywybsPDytjolwcP4
figma_page_id: "1144:126"
target_node_ids: ["1144:157"]
source_data_ref: specs/data/beta.v1.0.0.json
source_data_digest_sha256: bd6c2e32a827b803cd83dbcc7f6a028f4947a356bd6807dc2a98ff009469a4ab
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
slot_applicability: NOT_APPLICABLE
data_refs: [specs/data/beta.v1.0.0.json, specs/tokens/beta.v1.0.0.json]
dependencies: [FOUNDATIONS-BLUEHEART-VARIABLES-001, FOUNDATIONS-TOKEN-VISIBILITY-001]
---

# Beta · BETA-001

Indicador no interactivo de una función o módulo en etapa beta. El [diseño fuente](https://www.figma.com/design/M7R0yrVYgJYGKB7JvJMd1C/AI-Blueheart-DS-%7C-Area-de-trabajo?node-id=2340-263) fija ocho variantes. [Captura del set](../../sources/figma-snapshots/beta-2026-12-10/source.json) · [Datos de anatomía](../data/beta.v1.0.0.json) · [Tokens delegados](../tokens/beta.v1.0.0.json).

## Guía semántica normativa

Usa **Claro** sobre superficies claras, como una fila inactiva o un header. Usa **Sobre color** en filas activas y para el indicador del Sidebar colapsado. El contenido por defecto es «Beta» con Phosphor Flask Fill. Beta comunica etapa del módulo. Badge comunica estados o atributos del dato. Reserva Beta para la navegación y las funciones que correspondan.

| Tamaño | Alto | Ancho | Icono | Texto Manrope Bold |
| --- | ---: | --- | ---: | --- |
| Small (default) | 20 px | Hug, 59 px de referencia | 12 px | 12/20 px |
| Medium | 24 px | Hug, 63 px de referencia | 16 px | 12/16 px |
| Large | 32 px | Hug, 76 px de referencia | 16 px | 14/24 px |
| Compacto | 20 px | 20 px fijo | 12 px | Sin etiqueta visible |

Radio de 4 px y gap de 4 px. Padding inline de 8 px en Small y Medium, 12 px en Large y 0 px en Compacto. Padding vertical de 4 px en Medium y Large, 0 px en Small y Compacto. El gradiente de Claro va de inicio a fin de izquierda a derecha. Contable y Servicios usan morado. Administrativo y Personas usan azul. Sobre color usa fondo blanco y el acento oscuro correspondiente en texto e icono. Los 25 tokens internos consumen semánticos por modo y llevan scopes vacíos.

## Propiedades y accesibilidad

Figma usa Variante, Tamaño, Etiqueta, Ícono y Mostrar ícono. Web usa `surface="light" | "on-color"` y `size="small" | "medium" | "large" | "compact"`. Small y Medium permiten editar texto, intercambiar el icono y ocultarlo. Large conserva texto «Beta» y Flask Fill. Compacto conserva el icono visible e intercambiable. P-SLOTS NOT_APPLICABLE por anatomía fija.

El indicador está fuera de la secuencia de foco. En compacto, el destino de navegación conserva su nombre accesible y describe el estado con el Tooltip «Nombre · Beta». La integración de Sidebar sigue su [enmienda](sidebar.beta.amendment.v1.0.0.md).

## Aceptación

Verificar las ocho variantes, tokens enlazados, gradiente, medidas, los cuatro modos, contraste, defaults, edición real y ausencia de foco propio. [QA documental](../../qa/contracts/beta.v1.0.0.review.md).
