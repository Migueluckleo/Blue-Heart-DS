---
contract_schema: sdd-project/0.2
contract_id: SNACKBAR-001
name: Snackbar
type: component
status: DELEGATED_FOR_BUILD
version: 1.0.0
figma_page_name: Snackbar
target_file_key: yZsIpXywybsPDytjolwcP4
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
slot_applicability: NOT_APPLICABLE
source_data_ref: specs/data/snackbar.v1.0.0.json
source_data_digest_sha256: 68dabf55fc080fb324d099a4cddc185e74df3a6c7d2c1758a79c824c6da7a635
data_refs: [specs/data/snackbar.v1.0.0.json, specs/tokens/snackbar.v1.0.0.json]
dependencies: [FOUNDATIONS-BLUEHEART-VARIABLES-001, FOUNDATIONS-TOKEN-VISIBILITY-001, BUTTON-001, ICON-BUTTON-001]
---

# Snackbar · SNACKBAR-001

Confirma brevemente una acción reciente sin interrumpir la tarea. Usa un mensaje de hasta dos líneas, sin título ni color de estado. Para errores, advertencias o información que debe quedar disponible, usa el patrón de aviso persistente aplicable. [Fuente Figma](https://www.figma.com/design/M7R0yrVYgJYGKB7JvJMd1C/AI-Blueheart-DS-%7C-Area-de-trabajo?node-id=2055-45) · [Captura estructurada](../../sources/figma-snapshots/snackbar-2026-12-04/source.json).

## Variantes y propiedades

| Propiedad | Figma | React |
|---|---|---|
| layout | inline por defecto. Message y Actions en una fila. stacked pone Content arriba y Actions, alineado al final, debajo. | `layout="inline"` por defecto. El anfitrión usa `stacked` para mensajes de dos líneas o una acción larga. |
| Message | Texto editable. Consume todo el ancho disponible. Muestra de origen: Póliza P-0042 guardada como borrador. | `notification.message`. El anuncio usa el mensaje completo. |
| Show icon / Icon | Apagado por defecto. Intercambio Phosphor, CheckCircle Fill de 20 px inicialmente. | `notification.showIcon` y `notification.icon`. El icono es decorativo y conserva peso Fill. |
| Show action / Action | Activo en la muestra. Instancia local Button/text small inverse. Label editable en la instancia anidada. Ejemplos Deshacer y Ver estado. | `notification.action` opcional, con `label` y `onSelect`. Usa un solo verbo de acción y conserva el cierre visible. |
| Show dismiss | Activo. Instancia local Icon Button/ghost small inverse, X Light, sin selección ni badge. | `notification.showDismiss` puede ocultar el cierre cuando no existe acción. Nombre accesible Cerrar notificación. |

P-SLOTS NOT_APPLICABLE. Ícono intercambiable, un mensaje, una acción tipada y un cierre cubren la anatomía observada. El set conserva los controles como instancias enlazadas con sus maestros y tokens.

## Geometría y tokens

Ancho de muestra 440 px, rango 320–616 px y altura ajustada al contenido. En web el ancho puede bajar de 320 px si la ventana no tiene espacio. El mensaje usa Manrope Regular 14/20 y tracking 0. Preparar textos de hasta dos líneas, sin información esencial que dependa del truncamiento visual. Inline usa padding arriba/final/abajo de 8 px, inicio de 16 px y gap 12 px. Stacked usa 12/8/8/16 px, gap vertical 4 px y gap interno de Content de 12 px. Ambas variantes usan separación de 4 px entre controles y radio 8 px. La sombra tiene desplazamiento 0 × 8 px, blur 24 px y spread −2 px.

Las 21 variables observadas de superficie, texto, icono, sombra, geometría y tipografía se adoptan con un token adicional para el inset de 24 px, derivado de la Description y resuelto en la escala existente. Todos los tokens de `snackbar/*` usan scopes vacíos y aliases de componente → semántico → primitivo en los cuatro modos de producto. Action y Dismiss heredan sus propios namespaces. [Datos de componente](../data/snackbar.v1.0.0.json) · [Tokens](../tokens/snackbar.v1.0.0.json).

### Superficie en tema oscuro

La Description de origen menciona invertir a superficie clara en una app oscura. La evidencia del nodo y el Playground inspeccionado solo acredita superficie oscura en Contable, Administrativo, Servicios y Personas. La superficie clara, sus valores y los controles sobre ella quedan `UNRESOLVED` hasta contar con la referencia; las cuatro marcas existentes conservan la receta observada.

## Funcionamiento y accesibilidad web

Monta un Snackbar por ámbito dentro del tema de producto. El anfitrión pasa un único objeto con ID de ocurrencia y lo retira en `onDismiss`; un ID nuevo reemplaza al anterior y reinicia la duración. Se posiciona abajo al centro, a 24 px del borde inferior cuando hay espacio. Dura 6 s o 10 s con acción. Conserva el tiempo restante mientras el puntero o el foco están dentro. Escape cierra el aviso y el cierre gestiona el foco si la persona estaba dentro. `onDismiss` recibe ID y motivo `timeout`, `escape` o `dismiss`. El anfitrión conecta la acción y decide si retira el aviso o muestra otro resultado.

El texto se anuncia mediante una región persistente `role="status"`, `aria-live="polite"`, independiente de los controles. La aparición conserva el foco actual. El anuncio, temporizador y teclado corresponden a React; las dos variantes fuente no traen reacciones Figma.

## Guía semántica normativa

La [guía contextual aprobada](snackbar.contextual-usage.amendment.v1.0.0.md) y los [patrones de feedback](../patterns/feedback.contextual-temporary.amendment.v1.0.0.md) amplían elección, contenido, controles y composición; conservan la receta técnica, datos, tokens y API vigentes.

Usa Snackbar para confirmar el resultado de una acción inmediata que puede dejarse pasar, por ejemplo al guardar un borrador. Escribe qué ocurrió y, si ayuda, identifica el registro afectado. Reserva el único CTA para una acción breve y directa, como Deshacer, y conserva el control de cierre cuando haya CTA. Usa inline para una línea y stacked cuando el texto requiera dos líneas o el CTA necesite más espacio. Para un error o un mensaje que exija lectura, utiliza un aviso persistente junto al contenido afectado.

## Description exacta

SNACKBAR-001 · Confirmación breve de una acción reciente. Usa inline para una línea y stacked para hasta dos líneas o una acción larga. Message es editable. Show icon arranca apagado y admite Phosphor Fill de 20 px. Show action usa Button/text small inverse con una acción de verbo claro. Mantén Show dismiss activo cuando haya acción. El cierre usa Icon Button/ghost small inverse. Web: abajo al centro a 24 px, una a la vez, 6 s o 10 s con acción, pausa con puntero o foco, Escape y anuncio cortés. Usa un aviso persistente para errores o contenido que exige leer o decidir. Ficha Snackbar / SNACKBAR-001.

## Aceptación

Leer las dos variantes, propiedades, instancias oficiales, pesos, texto y bindings del maestro. Verificar los 22 aliases y scopes por modo. Probar en el catálogo la acción, cierre, reemplazo sin cola, tiempos, pausa por foco y puntero, Escape, anuncio, layouts y ancho reducido.

## Trazabilidad de implementación

[Snackbar en el Oficial](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=1061-2) · [Lectura y estado de implementación](../../implementations/figma/snackbar-2026-12-04/readback.json) · [QA documental](../../qa/contracts/snackbar.v1.0.0.review.md) · [QA Figma y web](../../qa/implementations/snackbar.v1.0.0.review.md).
