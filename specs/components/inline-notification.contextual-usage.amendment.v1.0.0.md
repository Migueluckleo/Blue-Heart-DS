---
contract_schema: sdd-project/0.2
contract_id: INLINE-NOTIFICATION-001
amendment_id: INLINE-NOTIFICATION-CONTEXTUAL-USAGE-001
name: Inline Notification · Aviso persistente junto al contenido
type: amendment
version: 1.0.0
status: APPROVED
last_updated: 2026-12-11
base_contract: specs/components/inline-notification.contract.v1.0.0.md
base_contract_id: INLINE-NOTIFICATION-001
applies_to: [INLINE-NOTIFICATION-001]
related_components: [SNACKBAR-001, TOAST-001, BUTTON-001, ICON-BUTTON-001, LOGOS-001, INPUT-001, APP-SHELL-001, FLOATING-ACTIONS-001]
pattern_ids: [FEEDBACK-CONTEXTUAL-PERSISTENT-001, FEEDBACK-FORM-RECOVERY-001, FEEDBACK-BULK-SELECTION-001, FEEDBACK-MESSAGE-CONTENT-001]
slot_applicability: NOT_APPLICABLE
approval_ref: sources/inventories/inline-snackbar-contextual-usage.approval.2026-12-11.json
supersedes_scope: Adopta uso contextual del PDF de 20 páginas; conserva cinco tipos, receta CTA centrada, indicador, datos, tokens y API vigentes
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
---

# Inline Notification · Guía contextual

Adopta las páginas 1–8, 14–18 y 20 del PDF revisado de Inline Notification y Snackbar. Leer con el [contrato base](inline-notification.contract.v1.0.0.md), [CTA opcional](inline-notification.cta.amendment.v1.0.0.md), [layout centrado e isotipo](inline-notification.layout-isotipo.amendment.v1.0.0.md) y [patrones de feedback](../patterns/feedback.contextual-temporary.amendment.v1.0.0.md). La petición «vuelvelo md» adopta esa propuesta para documentación; no acredita escrituras nuevas en Figma ni cambia código o tokens.

## Guía semántica normativa

### Intención y elección

**INLINE-INTENT-01.** Usar un aviso persistente junto al contenido afectado cuando su explicación, condición o recuperación siga siendo relevante para la tarea. Si desaparecer sin lectura impediría comprender el resultado o resolver algo, no depender de Snackbar. La familia no tiene temporizador nativo.

| Situación | Haz | Evita |
|---|---|---|
| Hay movimientos por conciliar | Aviso junto a la revisión del periodo, con siguiente paso concreto. | Mensaje flotante que desaparece antes de resolver. |
| No se guardaron los cambios | Explicar la falla, conservar datos y ofrecer recuperación real. | Anunciar éxito al hacer clic o retirar automáticamente el error activo. |
| Un campo tiene formato incorrecto | Error junto al input; resumen contextual si hay varios. | Reemplazar errores de campo por una caja general sin localización. |
| Guardado confirmado, sin condición pendiente | Resolver [Snackbar](snackbar.contextual-usage.amendment.v1.0.0.md) si basta una confirmación temporal. | Mantener avisos redundantes que desplazan el contenido. |
| Evento de sistema fuera del contexto visible | Resolver [Toast](toast.contract.v1.0.0.md), según su contrato existente. | Convertir un aviso local en una pila o trasladar loading de Toast a esta familia. |

### Cinco tipos, un significado claro

**INLINE-TYPE-01.** Elegir por el hecho, no por el color de marca o la forma de la caja. Mantener el significado al cambiar de tema.

| type | Cuándo usar | Ejemplo | Indicador oficial |
|---|---|---|---|
| neutral | Novedad o comunicación sin severidad. | Conoce las novedades. Consulta las mejoras disponibles para tu empresa. | Confetti Regular, 24 px. |
| info | Condición o explicación útil para la tarea. | El periodo está en revisión. Puedes consultar los movimientos. | Info Fill, 24 px. |
| success | Resultado completo y confirmado que conviene conservar en contexto. | La importación terminó. Se agregaron 24 movimientos. | CheckCircle Fill, 24 px. |
| warning | Condición que necesita atención antes de continuar o decidir. | Hay movimientos sin conciliar. Revisa los pendientes antes de cerrar. | Warning Fill, 24 px. |
| error | Falla real con explicación y recuperación. | No se guardaron los cambios. Se conservan tus datos; verifica la conexión. | XCircle Fill, 24 px. |

No usar info para suavizar un bloqueo, neutral como éxito ambiguo ni success para un resultado parcial sin explicar lo pendiente. Los glyphs y sus colores no sustituyen texto comprensible.

### Texto, enlace, CTA y cierre

**INLINE-CONTENT-01.** Title resume el hecho; Description explica alcance, efecto o recuperación. Evitar repetir la misma frase. El título del aviso no reemplaza al Section Header ni al encabezado de página. Una frase clara puede bastar; no publicar una composición sin información sustantiva.

**INLINE-LINK-01.** Link consulta o navega a un destino real: «Cómo conciliar». El anfitrión aporta `link={label,href}` y un texto reconocible. El rango subrayado de la fuente Figma no demuestra un destino configurado. No usar «Haz clic aquí» cuando se puede nombrar el recurso.

**INLINE-CTA-01.** Una única acción opcional usa Button `secondary`, `small`, superficie default, sin iconos por defecto. `showCta=false` inicialmente. Al activarla, adaptar `ctaLabel` al efecto concreto y conectar `onCta`. No sustituir por Primary, Text, Ghost o Text Inverse; no agregar varios CTAs ni hijos arbitrarios. Un CTA visible sin efecto no es un ejemplo funcional.

**INLINE-DISMISS-01.** Dismiss usa Icon Button `ghost`, `small`, superficie default, X Light. `showDismiss=true` por defecto, pero React requiere también `onDismiss` para dibujarlo. El anfitrión retira el aviso y resuelve el foco si desaparece un control enfocado. Personalizar `dismissLabel` si ayuda a identificar el aviso. No asumir restauración de foco automática en Inline Notification.

**INLINE-EFFECTS-01.** CTA, Link y Dismiss tienen efectos independientes. Ejecutar CTA no descarta el aviso automáticamente; cerrar no corrige el problema, cancela la operación ni ejecuta el CTA. Si resolver la condición es necesario, conservar el mensaje y omitir el cierre.

### Propiedades y configuraciones válidas

| Propiedad React | Inicial / comportamiento | Criterio de uso |
|---|---|---|
| `type` | `neutral`; cinco tipos oficiales. | Declarar el tipo por intención. |
| `title`, `showTitle` | Texto opcional; visibilidad inicial true. Solo aparece con texto no vacío. | Resumen breve, distinto de Description. |
| `description`, `showDescription` | Texto opcional; visibilidad inicial true. | Explicar lo necesario. Ocultarla oculta también Link. |
| `link` | Opcional, `{label,href}`. | Consulta con destino real; vive en Description. |
| `showIcon` | true. | Controla tanto glyph como isotipo. |
| `isotipo` | Ausente conserva el glyph; `{src,alt}` lo reemplaza. | Solo identidad oficial útil para entender el aviso. |
| `showCta` | false. | Activar solo una acción pertinente. |
| `ctaLabel`, `onCta` | Label inicial «Ver detalles»; efecto del anfitrión. | Etiqueta explícita y operación real. |
| `showDismiss`, `onDismiss` | true más callback requerido para dibujar el cierre. | Omitirlo cuando la condición deba resolverse. |
| `dismissLabel` | «Cerrar notificación». | Nombre accesible contextual cuando ayude. |
| `className` | Composición externa. | No usar para alterar receta, tokens, mínimos o variantes. |

**INLINE-VISIBILITY-01.** Ocultar partes no crea tipos ni tamaños nuevos. `showDescription=false` retira Description y Link; `showIcon=false` oculta cualquiera de los dos modos de indicador sin borrar la elección que mantiene el anfitrión. Si no quedan título, descripción, indicador, CTA o cierre visibles, React devuelve `null`. Que la API admita solo icono o solo acción no los convierte en un mensaje entendible.

### Icono e isotipo

**INLINE-IDENTITY-01.** Preferir el icono de estado en avisos generales. Usar isotipo cuando la identidad del producto aporta contexto a una conexión, integración o comunicación atribuible a ese producto. Reemplaza el glyph, no se suma a su lado ni elimina la necesidad de expresar gravedad en el texto.

**INLINE-ISOTIPO-01.** Usar solo los 21 productos autorizados con `type=isotipo` en Logos. Máximo 32 × 32 px, centrado y con proporción original; conservar arte y colores. No estirar, recortar, recolorear ni inventar desde logos horizontales, verticales, marca corporativa o personajes. El contenedor cuadrado no exige hacer cuadrado el arte.

**INLINE-ISOTIPO-02.** Figma expone Indicator `source=icon|isotipo` y swaps Icon/Isotipo. React recibe `{src,alt}` con recurso oficial y nombre del producto. La imagen no se vuelve acción ni punto de foco. Los helpers son internos; este uso no crea un export público Logos o una galería web nueva. Recursos verificados: [Contabilidad](../../sources/assets/inline-notification/isotipo-contabilidad.svg) y [XML en línea](../../sources/assets/inline-notification/isotipo-xml-en-linea.svg).

### Tamaño, alineación y App Shell

**INLINE-LAYOUT-01.** Conservar una fila sin wrap de sus hijos principales: **Content → CTA → Dismiss**, todos centrados verticalmente y con gap de 16 px entre hijos visibles. Content es Fill; texto Hug en altura; CTA y cierre conservan su tamaño. El indicador se centra con respecto al texto. Ocultar CTA no reserva ancho ni crea una fila vacía. No usar el layout vertical inicial ni la alineación inferior histórica.

**INLINE-WIDTH-01.** Referencia 602 px, mínimo 320 px y altura adaptable. A 320 px CTA y cierre permanecen a la derecha; el texto puede quedar estrecho y crecer mucho en altura. Dar ancho suficiente y redactar con brevedad; no reducir tipografía, escalar controles ni inventar un breakpoint que apile el CTA. Sin recortes no significa buena lectura. Si el contenedor no admite el mínimo, revisar el patrón de presentación.

**INLINE-SHELL-01.** Ubicar dentro del área de contenido y junto a la sección, formulario o colección que explica. Conservar Section Header, espacios y anatomía de App Shell; no colocar errores locales en Header global ni usar el aviso como barra de selección. Para feedback con Floating Actions, aplicar `FEEDBACK-BULK-SELECTION-001`.

### Estados, temas y accesibilidad

**INLINE-STATE-01.** La familia no ofrece ejes globales loading, disabled, selected o size small/medium/large. Estados de interacción pertenecen a los controles anidados y no crean un estado de toda la caja. Focus indica navegación de teclado (Tab/Shift+Tab); no lo forzar por hover, clic, selección o aparición del aviso. Input conserva su foco de edición propio.

**INLINE-A11Y-01.** Neutral/info/success usan `role=status`; warning/error usan `role=alert` en el bloque de texto. CTA y Dismiss quedan fuera de ese bloque. Evitar remontar avisos idénticos continuamente. El glyph es decorativo; el isotipo lleva alt del producto. Mantener orden visual y recorrido de teclado coherentes, enlaces reales y nombres accesibles.

**INLINE-THEME-01.** Contable, Administrativo, Servicios y Personas conservan aliases oficiales y significado. No recolorear para crear severidades. La excepción de contraste del indicador warning de aproximadamente 2.962:1 sigue documentada; no se corrige con overrides ni acredita AA global. No trasladar esa excepción a todo el texto o a otra familia.

## Registro para las skills y aceptación

Resolver `INLINE-NOTIFICATION-001`, contrato base, CTA, layout/isotipo, esta guía y el patrón pertinente antes de construir. Registrar intención y permanencia, sección afectada, tipo, texto, visibilidades, indicador/recurso oficial, href, CTA/efecto, cierre/foco, ancho y tema. Conservar IDs de patrón, props reales y responsabilidades del anfitrión.

Comprobar cinco tipos, cuatro temas, texto significativo y visibilidades; sin callback no hay cierre; ocultar Description retira Link; icon/isotipo y ratios ≤32; CTA Secondary Small centrado a 602 y 320; enlace/CTA/cierre independientes; error persistente y recuperación de foco del anfitrión. La producción del PDF ejecutó 50 comprobaciones locales sobre ambas familias; esa evidencia previa no es una nueva ejecución Figma ni una prueba de voz con lector de pantalla.

## Description exacta

INLINE-NOTIFICATION-001 · Aviso persistente junto al contenido afectado. Elige neutral/info/success/warning/error por el hecho y conserva texto que explique alcance y siguiente paso. CTA opcional apagado por defecto: Secondary Small, centrado entre Content y Dismiss en una fila; no baja a otra fila a 320 px. Icono de estado o isotipo oficial proporcional ≤32×32. Show description oculta también Link; Show icon controla ambos indicadores. El anfitrión conecta CTA, href y cierre de forma independiente. Cerrar no resuelve una condición activa. Snackbar confirma brevemente; Toast comunica eventos de sistema fuera del contexto visible.
