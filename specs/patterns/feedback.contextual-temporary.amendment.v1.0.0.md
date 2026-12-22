---
contract_schema: sdd-project/0.2
contract_id: INLINE-NOTIFICATION-001
amendment_id: FEEDBACK-CONTEXTUAL-TEMPORARY-PATTERNS-001
name: Feedback · Avisos contextuales y confirmaciones temporales
type: amendment
version: 1.0.0
status: APPROVED
last_updated: 2026-12-11
base_contract: specs/components/inline-notification.contract.v1.0.0.md
base_contract_id: INLINE-NOTIFICATION-001
applies_to: [INLINE-NOTIFICATION-001, SNACKBAR-001, APP-SHELL-001, INPUT-001, TABLE-001, FLOATING-ACTIONS-001]
related_components: [INLINE-NOTIFICATION-001, SNACKBAR-001, TOAST-001, APP-SHELL-001, INPUT-001, TABLE-001, FLOATING-ACTIONS-001, BUTTON-001, ICON-BUTTON-001, LOGOS-001, LOADER-001, BADGE-001, CHIP-001, TABS-001]
pattern_ids: [FEEDBACK-CONTEXTUAL-PERSISTENT-001, FEEDBACK-FORM-RECOVERY-001, FEEDBACK-RECENT-ACTION-001, FEEDBACK-BULK-SELECTION-001, FEEDBACK-MESSAGE-CONTENT-001]
slot_applicability: NOT_APPLICABLE
approval_ref: sources/inventories/inline-snackbar-contextual-usage.approval.2026-12-11.json
supersedes_scope: Adopta patrones del PDF revisado; coordina contexto y tiempo sin alterar geometría o API de los componentes
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
---

# Feedback · Patrones contextuales

Consumir con las guías de [Inline Notification](../components/inline-notification.contextual-usage.amendment.v1.0.0.md) y [Snackbar](../components/snackbar.contextual-usage.amendment.v1.0.0.md). Los cinco patrones adoptan el PDF de 20 páginas, incluida la propuesta de coexistencia de la página 14. No son familias nuevas ni cambios de tokens, estados o API. P-SLOTS NOT_APPLICABLE al patrón; conservar Slots del anfitrión, incluido General actions de Floating Actions.

## Guía semántica normativa

### Decidir por intención, alcance y permanencia

**FEEDBACK-CHOOSE-01.** Preguntar: si desaparece antes de leerse, ¿la persona puede continuar y comprender el resultado? Si necesita la explicación para decidir o recuperarse, conservarla junto al contenido afectado. El color y la forma de la caja no eligen el patrón.

| Necesidad | Familia / patrón | No sustituir por |
|---|---|---|
| Condición, advertencia o falla de sección que sigue vigente. | Inline Notification junto a la sección. | Snackbar temporal o mensaje en Header global. |
| Problema localizado de captura. | Error del Input; resumen persistente cuando ayude. | Una alerta general que no permite localizar el campo. |
| Resultado reciente completo, sin instrucción obligatoria pendiente. | Snackbar. | Caja de error, aviso persistente redundante o pila de confirmaciones. |
| Proceso en curso. | Loader/progreso según el contexto y contrato. | Success prematuro o loading inventado en Snackbar. |
| Evento/proceso de sistema fuera del contexto visible. | [Toast](../components/toast.contract.v1.0.0.md), por su contrato vigente. | Trasladar su pila, loading o severidades a Snackbar. |
| Estado permanente del registro, filtro o sección. | Badge, Chip o Tabs por su intención propia. | Notificación como sustituto de estado, selección o navegación. |

La referencia a Toast distingue una familia incorporada después del PDF. Es enlace a su contrato existente, no una nueva guía contextual de Toast ni una ampliación de su comportamiento.

### FEEDBACK-CONTEXTUAL-PERSISTENT-001 · Explicación cerca del contenido

**FEEDBACK-CONTEXT-01.** Ubicar Inline Notification dentro del contenido de App Shell, junto a la sección, colección o tarea que explica. Mantener Section Header y espacios oficiales. Una advertencia del periodo pertenece a su revisión; un error local no vive en Header. Expresar hecho, alcance y siguiente paso. Conservar el aviso sin cierre cuando resolver la condición es necesario.

**FEEDBACK-CONTEXT-02.** Title resume; Description desarrolla; Link consulta un destino real; CTA ejecuta una operación; Dismiss retira el mensaje. Mantener independientes esos efectos. CTA es Secondary Small y se centra entre Content y Dismiss en la misma fila, incluso a 320 px. No usar el layout inferior histórico, varias acciones o un estado loading del contenedor. Elegir isotipo oficial solo si aporta identidad y conservar el significado en texto.

### FEEDBACK-FORM-RECOVERY-001 · Fallo de guardado y validación

**FEEDBACK-FORM-01.** Validar con los controles del formulario. Identificar errores junto a sus campos y aportar resumen contextual si orienta a varios problemas. «No se guardaron los cambios. Se conservan tus datos. Verifica la conexión e inténtalo de nuevo» es un mensaje de recuperación, no una confirmación temporal.

**FEEDBACK-FORM-02.** El anfitrión conserva datos y contexto, conecta reintento y maneja foco. No borrar captura, navegar o anunciar guardado como consecuencia del clic. Solo tras resultado confirmado puede aplicar `FEEDBACK-RECENT-ACTION-001`. Cerrar el aviso no vuelve válido un campo ni cambia el resultado de la solicitud. Aplicar también [formularios en App Shell](forms.app-shell.amendment.v1.0.0.md) y [Input/Dropdown](inputs-dropdowns.forms.amendment.v1.0.0.md).

### FEEDBACK-RECENT-ACTION-001 · Confirmación temporal

**FEEDBACK-RECENT-01.** Tras una operación confirmada, mostrar Snackbar con un ID de ocurrencia nuevo y mensaje concreto. Inline para una línea/CTA corto; stacked para dos líneas o CTA largo. Mantener un único aviso visible por ámbito y la receta inversa: Text Small Inverse para acción y Ghost Small Inverse para cierre. Con acción, el cierre permanece.

**FEEDBACK-RECENT-02.** Una acción opcional debe ser real, breve y relacionada con el resultado. «Deshacer» exige reversión implementada. El anfitrión decide si conserva, retira o reemplaza tras ejecutarla; no anunciar el resultado de esa acción antes de comprobarlo. El estado confirmado sigue consultable en su contexto, incluso si el Snackbar expira.

**FEEDBACK-RECENT-03.** Conservar temporizador 6 s/10 s con acción, pausa del tiempo restante por hover/foco, reemplazo por ID sin cola, aparición sin autofocus y anuncio cortés independiente de controles. Escape es prevenible y también actúa con foco fuera; cerrar desde dentro puede devolver el foco al elemento previo conectado. El host retira solo el ID vigente. No inventar duration, queue, severity o loading.

### FEEDBACK-BULK-SELECTION-001 · Feedback y Floating Actions

**FEEDBACK-BULK-01.** En tablas, Floating Actions aparece desde **dos IDs únicos seleccionados**, centrada en el viewport a **32 px** inferiores. Snackbar se centra en el mismo viewport a **24 px**. Mostrarlas simultáneamente puede superponer controles. No resolverlo cambiando offsets, z-index o geometría oficiales ni deducir un coordinador universal inexistente.

**FEEDBACK-BULK-02.** Si la selección sigue siendo útil, mantener la barra y comunicar el resultado con Inline Notification cerca de la colección. Si la operación terminó y la barra ya cumplió su función, retirarla según el flujo de selección y después mostrar Snackbar. No limpiar selección útil solo para liberar espacio ni esconder su barra dejando 2+ IDs sin acceso a acciones.

**FEEDBACK-BULK-03.** La operación toma los IDs y el alcance al activar; el contador coincide con esa selección. El clic no acredita éxito. En fallo conservar selección útil y recuperación. Si se desmonta un control enfocado, resolver destino estable conforme al patrón de tablas. La X de Floating Actions limpia selección según ese patrón; la X de Snackbar solo retira su aviso. No intercambiar sus efectos o nombres.

El anfitrión posiciona Floating Actions fuera de ancestros que alteren fixed y conserva contenido final alcanzable. La familia no se posiciona sola. Consultar [Floating Actions](../components/floating-actions.contextual-usage.amendment.v1.0.0.md) y [selección de tablas](tables-pagination-selection.amendment.v1.0.0.md). Este patrón adopta coordinación por contexto/secuencia; no introduce apilado automático o una tercera barra.

### FEEDBACK-MESSAGE-CONTENT-001 · Hecho, objeto y siguiente paso

**FEEDBACK-WRITE-01.** Redactar hechos específicos: «Se guardaron los cambios», «Se archivaron 24 comprobantes». Nombrar cantidades y objetos cuando despejan dudas. Evitar «Éxito» o «Aviso importante» sin explicar qué ocurrió. En resultado parcial, decir qué terminó y qué sigue pendiente; no presentar 24 de 30 importados como éxito completo.

**FEEDBACK-WRITE-02.** No repetir título y descripción ni depender del glyph, color o truncamiento. No encadenar un aviso por registro de una operación masiva. Los datos son del anfitrión; los números de ejemplo no fijan límites. El mensaje no debe prometer persistencia, guardado, conciliación o reversión que no implementa la pantalla.

### Foco, anuncios, tema y límites compartidos

**FEEDBACK-A11Y-01.** Inline usa status para neutral/info/success y alert para warning/error; Snackbar usa una región status polite persistente con mensaje completo. Controles fuera del bloque de anuncio, nombre accesible y orden coherente. Focus corresponde a navegación de teclado de los controles, no a una caja seleccionada ni a hover o clic. No robar foco al confirmar; restaurarlo solo según el comportamiento de la familia y el flujo.

**FEEDBACK-LIMITS-01.** Conservar aliases y cuatro temas oficiales. No crear nueva paleta de severidad ni transferir inverse entre familias. Siguen las limitaciones de indicador warning (~2.962:1), Text Inverse Pressed Administrativo (~4.44:1) y superficie clara de Snackbar `UNRESOLVED`. No prometer AA global, lector de pantalla probado o reacciones Figma a partir de capturas y QA DOM.

### Registro previo para Autocontenida y Portable

Antes de construir, resolver los contratos/guías de las familias realmente usadas y registrar:

1. Hecho disparador y resultado confirmado o pendiente; objeto, cantidad y ámbito.
2. Familia elegida, por qué y patrón estable; duración/permanencia necesaria.
3. Texto completo, tipo o layout, visibilidades e indicador oficial si aplica.
4. Props reales, CTA y efecto, enlace/destino, reversibilidad y cierre.
5. Ubicación, ancho/viewport, tema y fondo inmediato de los controles.
6. Estado de selección y coexistencia con Floating Actions; secuencia/contexto elegidos.
7. Anuncio, recorrido de teclado y destino de foco al cerrar o desmontar.
8. Evidencia de QA web o Figma real, separada de una prueba documental o fixture.

No confundir un catálogo o grafo actualizado con una pantalla validada. La implementación React gobierna su API y comportamiento local; el contrato gobierna diseño y propósito. Ni el patrón ni el empaquetado autorizan publicar, reinstalar skills o modificar Figma.

## Aceptación

Comprobar decisiones guardar confirmado/fallo, revisión pendiente, error de campo y resultado parcial; CTA/link/cierre independientes; dos layouts y cinco tipos donde corresponda; Focus de teclado y límites de anuncio; 0/1/2+ seleccionados, anclajes 24/32 y ausencia de superposición mediante la decisión del anfitrión. No inventar un componente Form, una cola Snackbar o estados globales ausentes.
