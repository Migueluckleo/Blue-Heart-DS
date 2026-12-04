---
contract_schema: sdd-project/0.2
contract_id: DOT-001
amendment_id: DOT-CONTEXTUAL-USAGE-001
name: Dot · Presencia, novedades y conteos
type: amendment
version: 1.0.0
status: APPROVED
last_updated: 2026-12-04
base_contract: specs/components/dot.contract.v1.0.0.md
applies_to: [DOT-001]
related_components: [ICON-BUTTON-001, TAB-001, FLOATING-ACTIONS-001, BADGE-001, CHIP-001, LOADER-001]
pattern_ids: [DOT-PRESENCE-CONTEXT-001, DOT-UNREAD-SCOPE-001, DOT-SELECTION-SUMMARY-001]
slot_applicability: NOT_APPLICABLE
approval_ref: sources/inventories/dot-icon-button-contextual-usage.approval.2026-12-04.json
supersedes_scope: Amplía uso contextual y Description; conserva datos delegados, anatomía, tokens, variantes y API vigentes
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
base_contract_id: DOT-001
---

# Dot · Guía contextual

Adopta las páginas 1–7 y 18–19 del PDF de 27 páginas aprobado el 4 de diciembre de 2026, y su composición con Icon Button. Complementa [DOT-001](dot.contract.v1.0.0.md), [count-multi](dot.count-multi.amendment.v1.0.0.md), la [guía de Icon Button](icon-button.contextual-usage.amendment.v1.0.0.md) y los [patrones de señales y acciones](../patterns/dot-icon-button.signals-actions.amendment.v1.0.0.md). Datos, medidas y tokens se delegan a las fuentes de esos contratos; esta guía gobierna significado y uso contextual.

## Guía semántica normativa

### Elegir la familia y el significado

**DOT-INTENT-01.** Dot complementa una identidad, sección, control o resumen con presencia, novedades o una cantidad breve. No es acción ni recibe foco. El anfitrión conserva nombre, operación y alcance. Para estado consultable con texto usa Badge; para criterio o selección usa el control pertinente; para espera usa Loader; para sección hermana usa Tabs. Un círculo, color o número no determina familia.

| Tipo | Cuándo usar | Haz | Evita |
|---|---|---|---|
| active | Persona o canal disponible en un contexto definido. | Junto a identidad y «Atención disponible». | Interpretarlo como operación exitosa, permiso o autorización. |
| busy | Persona o canal ocupado. | Texto como «Ana está ocupada». | Usarlo como Loader o total de pendientes. |
| inactive | Persona o canal no disponible. | Explica el estado en ese contexto. | Deducir bloqueo, error o cierre de sesión. |
| notification | Hay novedades en un acceso o sección. | Define qué lo enciende y qué lo limpia. | Confundirlo con error, urgencia crítica o cantidad exacta. |
| count / count-multi | Cantidad con objeto y alcance. | «12 comprobantes seleccionados». | Un número sin unidad o un control adicional. |
| count-expand | Texto del límite definido por el anfitrión. | «99+», si ese es el umbral real de producto. | Esperar conversión automática de 100 o un umbral universal. |

**DOT-CONTEXT-01.** Busy y notification pueden compartir color alert. Acompañar presencia con texto o nombre accesible; no depender del color ni redibujar un semáforo. No hay temporizador, consulta de disponibilidad ni política de lectura incorporados.

### Conteos, cero, límites y accesibilidad

**DOT-COUNT-01.** Antes de componer, declarar qué se cuenta, colección/alcance, fuente del dato, formato y actualización. Cantidad visible, contenido abierto/afectado y nombre accesible coinciden. No mezclar total, filtrado, histórico o selección. Count y Max count son strings independientes; no consultan datos, localizan números ni calculan límites.

**DOT-COUNT-02.** Para novedades, ocultar la señal cuando no quedan pendientes. Conservar cero si es un dato significativo del anfitrión, por ejemplo una sección habilitada con estado vacío. Dato desconocido, carga o consulta fallida no equivalen a cero. Definir explícitamente cualquier límite; «99+» es ejemplo del anfitrión, no regla universal.

**DOT-ACCESS-01.** Dot web es aria-hidden y no interactivo. Comunicar significado o cantidad desde el nombre/texto accesible del anfitrión; no añadir una segunda parada Tab. «Abrir notificaciones, 12 sin leer» identifica acción y objeto. En Tab, conservar Label visible y usar el nombre accesible del conjunto cuando corresponda. Los anuncios de actualización, si se necesitan, pertenecen al anfitrión.

### Todas las variables existentes

| Dimensión | Uso y restricciones |
|---|---|
| Señales sin número | active/busy/inactive/notification, solo color=default, large 16 px / medium 12 px / small 8 px. |
| Contadores | count/count-multi/count-expand, large alto 20 px o medium alto 16 px; no existe contador small. |
| Texto | Count large Manrope Bold 12/16; medium 10/16. No encoger tipografía para acomodar dígitos. |
| Ancho | Un dígito conserva la forma compacta. Count-multi y count-expand usan 8 px por lado y ancho ajustado al texto. No igualar ancho de 12 y 2,600. |
| Color de contador | default conserva rol alert sin implicar error; brand sigue tema; neutral corresponde, entre otros casos, al resumen de selección; white conserva texto y contorno oscuros. |
| Contorno | Conserva separador de 1 px exterior y radio completo. No sustituir por círculo privado ni escalar con transform. |
| Temas | Contable, Administrativo, Servicios y Personas usan sus aliases. Cambiar tema no cambia significado ni urgencia. |
| Estados | No hay hover, pressed, focus, disabled, selected ni loading propios de Dot. |

**DOT-MAPPING-01.** Figma expone count-multi; React mantiene `type="count"` y detecta dos o más dígitos decimales, incluso con separadores como `2,600`. No pasar `type="count-multi"` a React. `type="count-expand"` muestra `maxCount`, independiente de `count`. Datos base y enmienda suman 36 variantes: 12 señales y 24 contadores. Texto, color visible y número de muestra no crean variantes adicionales.

**DOT-COMPOSITION-01.** Preservar tamaño y receta exigidos por el anfitrión. No inferir que Dot large mide lo mismo en presencia y conteo ni que coincide con un Button large. En Icon Button: large=count/large, medium=count/medium, small=notification/small sin números; danger no admite Dot. Inverse de Ghost no cambia Dot a white. Floating Actions usa large/neutral en su patrón de selección; el umbral de dos registros no es una regla universal de Dot.

## Description exacta

Texto para una futura sincronización Figma autorizada; esta tarea no modifica Figma.

DOT-001 · Uso contextual v1.0.0. Señala presencia, novedades o una cantidad con objeto y alcance. Conserva texto/nombre accesible en el anfitrión y no añadas foco propio. Active/busy/inactive describen disponibilidad; notification indica novedades. Count y count-expand no calculan límites ni lectura. Figma count-multi y React count amplio usan 8 px por lado; no existe conteo small. Conserva receta y tamaño del anfitrión.

## Aceptación y procedencia

Verificar elección de familia; tipos, tamaños, colores y límites admitidos; alcance del conteo; cero/desconocido; nombre accesible y ausencia de foco; mapeo Figma/React y conservación de Dot en Inverse. P-SLOTS NOT_APPLICABLE: anatomía fija, texto y propiedades acotadas; no children arbitrarios. Procedencia EXPLICIT: aprobación del PDF; DERIVED: conteo de variantes desde datos; OBSERVED: API y fixture React del PDF. El QA del PDF conserva su alcance local, sin afirmar servicios, ejecución nueva en Figma o certificación global de accesibilidad.
