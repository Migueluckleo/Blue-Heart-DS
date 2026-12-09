---
contract_schema: sdd-project/0.2
contract_id: TOAST-001
name: Toast
type: component
status: DELEGATED_FOR_BUILD
version: 1.0.0
figma_page_name: Toast
figma_page_id: "1097:5"
target_node_ids: ["1098:2"]
target_file_key: yZsIpXywybsPDytjolwcP4
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
slot_applicability: NOT_APPLICABLE
source_data_ref: specs/data/toast.v1.0.0.json
source_data_digest_sha256: b239b2779f04cc2329afc538ef5f42ed11e17e70faecf01b8418effa229ab323
data_refs: [specs/data/toast.v1.0.0.json, specs/tokens/toast.v1.0.0.json]
dependencies: [FOUNDATIONS-BLUEHEART-VARIABLES-001, FOUNDATIONS-TOKEN-VISIBILITY-001, BUTTON-001, ICON-BUTTON-001, LOADER-001]
---

# Toast · TOAST-001

Aviso flotante sobre un proceso o evento del sistema que ocurre fuera del contexto visible, como un timbrado masivo o un certificado por vencer. Usa Inline Notification cuando el mensaje corresponda a una sección específica y Snackbar para confirmar una acción reciente con una opción breve como Deshacer. [Fuente Figma](https://www.figma.com/design/M7R0yrVYgJYGKB7JvJMd1C/AI-Blueheart-DS-%7C-Area-de-trabajo?node-id=2057-135) · [Snapshot](../../sources/figma-snapshots/toast-2026-12-08/source.json)

## Variantes y propiedades

| type | Indicador | Anuncio | Duración |
| --- | --- | --- | --- |
| neutral | Confetti Regular | status | 6 s |
| info | Info Fill | status | 6 s |
| success | CheckCircle Fill | status | 6 s |
| warning | Warning Fill | alert | Persistente |
| error | XCircle Fill | alert | Persistente |
| loading | Loader medium brand | status | Hasta terminar el proceso o cerrar |

La franja, el ícono y el contenido comunican el estado. `Title` es editable y opcional. `Description` explica qué pasó y qué sigue en hasta tres líneas. `Show title`, `Show icon` y `Show dismiss` están encendidos por defecto. `Show action` inicia apagado. La acción usa Button Secondary small con etiqueta editable en la instancia y admite una acción breve, por ejemplo «Ver detalle», «Reintentar» o «Renovar». Dismiss usa Icon Button Ghost small sobre superficie default, X Light y el nombre accesible «Cerrar notificación». Loader conserva su anatomía y tokens propios.

P-SLOTS NOT_APPLICABLE. El título, la descripción, los indicadores y los dos controles tipados forman una anatomía fija. La pila web recibe una colección de avisos identificados.

## Geometría y tokens

El ancho de referencia es 374 px y la altura se ajusta al contenido. La franja de 4 px llena el alto. Content usa 16 px de padding y 12 px entre indicador, cuerpo y cierre. El indicador mide 24 px. Hay 8 px entre texto y acción y 4 px entre título y descripción. El contenedor usa radio de 8 px, borde interior de 1 px y sombra 0/8/24/−2 px. Los estilos `toast/title` y `toast/description` usan Manrope 14/20, tracking 0 y pesos SemiBold y Regular respectivamente.

Los 36 tokens de la referencia y el token de inset derivado de la Description usan el namespace `toast/`, scopes vacíos y alias componente → semántico → primitivo en los cuatro modos. El rol de acento loading usa el brand del modo. El color de los íconos Phosphor se vincula al token de su estado. Button, Icon Button y Loader conservan sus tokens internos. [Datos](../data/toast.v1.0.0.json) · [Tokens](../tokens/toast.v1.0.0.json)

## Funcionamiento web

El anfitrión controla una lista con ID por aviso, ordenada del más nuevo al más antiguo. La pila se ubica a 24 px de los bordes superior y final, crece hacia abajo con 8 px entre avisos y muestra como máximo tres. El ancho se reduce si el viewport no admite los 374 px. El temporizador corre mientras el aviso es visible y se pausa con el puntero o el foco. Los avisos persistentes se retiran desde el anfitrión o desde Cerrar. Sustituir loading por el resultado con el mismo ID cambia su anuncio y su régimen de duración. Cuando un aviso sale de la pila visible y vuelve a entrar, se inicia su temporizador. El anfitrión puede descartar un aviso si ya perdió vigencia.

El anuncio usa regiones de texto persistentes `status` y `alert` según la tabla. Anuncia el mensaje completo y conserva el foco al aparecer. Al cerrar desde un control del aviso se recupera el foco anterior cuando sigue disponible. La acción la resuelve quien consume Toast. El comportamiento de la animación del Loader se hereda del componente Loader.

## Guía semántica normativa

Usa Toast para avisos del sistema que necesitan verse aunque la persona esté en otra parte de la experiencia. Elige neutral para un evento general, info para novedades, success para un resultado completo, warning si se requiere atención, error cuando falló el proceso y loading mientras sigue en curso. Usa título breve y describe un siguiente paso concreto. Haz «Certificado por vencer. Renueva antes del 14 de diciembre». Evita «Aviso importante» sin explicar qué ocurrió. Coloca avisos de sección en Inline Notification y confirmaciones breves con Deshacer en Snackbar.

## Criterios de aceptación

Verificar las seis variantes, estados visibles por defecto, bindings propios, cuatro modos, estilos, Phosphor y las tres dependencias locales. Verificar en web la pila, el orden, ancho reducido, geometría, controles, tiempos, pausas, anuncio por estado y transición de loading a resultado. Las reglas temporales provienen de la Description de origen y se comprueban en web.

## Trazabilidad

[Toast en Oficial](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=1098-2) · [Ficha en Oficial](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=1098-116) · [Lectura posterior](../../implementations/figma/toast-2026-12-08/readback.json) · [QA documental](../../qa/contracts/toast.v1.0.0.review.md) · [QA de implementación](../../qa/implementations/toast.v1.0.0.review.md)
