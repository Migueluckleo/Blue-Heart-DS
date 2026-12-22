---
contract_schema: sdd-project/0.2
contract_id: SNACKBAR-001
amendment_id: SNACKBAR-CONTEXTUAL-USAGE-001
name: Snackbar · Confirmación temporal de una acción reciente
type: amendment
version: 1.0.0
status: APPROVED
last_updated: 2026-12-11
base_contract: specs/components/snackbar.contract.v1.0.0.md
base_contract_id: SNACKBAR-001
applies_to: [SNACKBAR-001]
related_components: [INLINE-NOTIFICATION-001, TOAST-001, BUTTON-001, ICON-BUTTON-001, APP-SHELL-001, FLOATING-ACTIONS-001]
pattern_ids: [FEEDBACK-RECENT-ACTION-001, FEEDBACK-BULK-SELECTION-001, FEEDBACK-MESSAGE-CONTENT-001]
slot_applicability: NOT_APPLICABLE
approval_ref: sources/inventories/inline-snackbar-contextual-usage.approval.2026-12-11.json
supersedes_scope: Adopta uso contextual del PDF de 20 páginas; conserva layouts, opciones, controles inverse, geometría, duración, datos, tokens y API vigentes
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
---

# Snackbar · Guía contextual

Adopta las páginas 1–2, 9–16 y 19–20 del PDF revisado. Leer con el [contrato base](snackbar.contract.v1.0.0.md), [datos](../data/snackbar.v1.0.0.json), [Buttons Text Inverse](button.text-inverse.amendment.v1.0.0.md), [Icon Button Ghost Inverse](icon-button.ghost-inverse.amendment.v1.0.0.md) y [patrones de feedback](../patterns/feedback.contextual-temporary.amendment.v1.0.0.md). Los contratos conservan autoridad; no se deduce comportamiento web de una imagen ni se atribuyen reacciones a las dos variantes Figma fuente.

## Guía semántica normativa

### Intención y elección

**SNACKBAR-INTENT-01.** Confirmar una acción reciente ya terminada que puede dejarse pasar sin perder información necesaria para continuar: «Se guardaron los cambios» o «Se movieron 24 comprobantes». El resultado sigue disponible en su contexto. No confirmar al iniciar una solicitud, mientras carga, ni antes de conocer su resultado.

| Haz | Evita |
|---|---|
| Confirmación breve y concreta de un resultado completo. | «Éxito» sin objeto ni efecto. |
| Acción opcional directa y relacionada con el resultado. | Varias acciones, navegación ajena o un paso obligatorio para continuar. |
| Deshacer solo si existe reversión real implementada. | Prometer deshacer un efecto irreversible. |
| Aviso persistente para un error, advertencia o contenido que exige lectura. | Convertir Snackbar en una variante de error que expira. |
| Resolver Toast para procesos/eventos de sistema fuera de contexto. | Añadir loading, título, severidades o una pila de Snackbar. |

### Layout, contenido y controles

**SNACKBAR-LAYOUT-01.** `layout=inline` por defecto para una línea y acción corta: mensaje y acciones comparten fila. Usar `stacked` cuando el mensaje necesita dos líneas o el CTA es más largo: Content arriba, Actions abajo a la derecha. No hay título ni nuevos layouts por visibilidad. Máximo dos líneas visuales; el anuncio conserva el mensaje completo. Redactar para el ancho real, sin ocultar instrucciones esenciales mediante truncamiento.

**SNACKBAR-ICON-01.** `showIcon=false` por defecto. Al activarlo usa CheckCircle Fill de 20 px y admite intercambio por un icono oficial que conserve el peso Fill. Es decorativo: no toma foco ni representa una acción. No convertirlo en alarma o añadir severidad solo por cambiar el icono.

**SNACKBAR-ACTION-01.** Una acción opcional usa Button **Text Small Inverse**, con Label visible y verbo claro. El anfitrión aporta `action={label,onSelect}`. El efecto es real y relacionado con el resultado: Deshacer o Ver comprobantes. No sustituir por Secondary, Primary o Text default sobre esta superficie. No agregar iconos o varios CTAs por analogía con Button genérico.

**SNACKBAR-DISMISS-01.** El cierre usa Icon Button **Ghost Small Inverse**, X Light, sin selected ni Dot; nombre «Cerrar notificación». `showDismiss=true` inicialmente. Si hay `action`, la X siempre permanece aunque `showDismiss=false`; solo sin acción se puede ocultar. Ocultar el cierre no vuelve persistente al Snackbar ni cambia su duración o Escape.

**SNACKBAR-DEFAULTS-01.** Show action está activo en la muestra Figma; React no dibuja acción sin objeto `action`. Ese ejemplo no es un default de negocio. La familia no ofrece ejes size, severity, loading, disabled o selected; los estados de los controles anidados no son estados del contenedor. P-SLOTS NOT_APPLICABLE: mensaje, icono intercambiable y controles únicos tipados, sin hijos arbitrarios.

| Propiedad React | Alcance / valor inicial | Responsabilidad |
|---|---|---|
| `notification` | Objeto o `null`. | Un único aviso visible por ámbito. null retira la caja y conserva vacía la región de anuncio. |
| `notification.id` | String requerido por ocurrencia. | ID nuevo reemplaza el anterior y reinicia el tiempo. |
| `notification.message` | String requerido. | Mensaje completo, explícito y hasta dos líneas visuales. |
| `notification.layout` | `inline`; alternativa `stacked`. | Elegir por longitud y acción. |
| `notification.showIcon` | false. | Indicador opcional decorativo. |
| `notification.icon` | CheckCircle por defecto al mostrarlo. | Phosphor oficial, Fill, 20 px. |
| `notification.showDismiss` | true; action obliga a conservar cierre. | No usar false para simular un aviso persistente. |
| `notification.action` | Opcional, `{label,onSelect}`. | Operación del anfitrión; define duración de 10 s. |
| `onDismiss(id,reason)` | Callback requerido. `timeout`, `escape` o `dismiss`. | Retirar solo el ID vigente y conservar foco cuando corresponda. |

### Tiempo, pausa y reemplazo

**SNACKBAR-TIME-01.** Duración nativa **6000 ms sin acción y 10000 ms con acción**. No existe prop de duración libre por instancia. Hover o foco dentro pausan el **tiempo restante**; salir reanuda lo pendiente, sin reiniciar desde cero. Mientras cualquiera de esas condiciones siga activa, permanece pausado. Ejemplo: tras 5 s de un aviso con acción, una pausa de 12 s deja 5 s al salir de ambas condiciones.

**SNACKBAR-REPLACE-01.** Montar un Snackbar por ámbito. Un ID nuevo sustituye el anterior e inicia una ocurrencia nueva; no existe cola nativa. Reutilizar el ID no representa un nuevo evento ni garantiza reiniciar el temporizador. No crear varios ámbitos simultáneos para mostrar una pila o duplicar el mismo resultado. Una operación masiva debe comunicar su resultado comprensible, no un aviso por cada registro.

**SNACKBAR-EFFECT-01.** `onSelect` no cierra automáticamente. El anfitrión decide conservar, retirar o reemplazar el aviso según el resultado real. No anunciar «Deshecho» antes de comprobar la reversión. El componente no guarda, archiva, consulta servicios ni persiste datos.

### Teclado y foco

**SNACKBAR-FOCUS-01.** La aparición conserva el foco actual. Es feedback no modal: no abre diálogo, no bloquea contenido y no contiene un focus trap. Tab permite llegar a sus controles. Focus es el estado de navegación con teclado (Tab/Shift+Tab), no selected, hover o una apariencia permanente de toda la caja. No forzarlo por clic ni al aparecer.

**SNACKBAR-KEYS-01.** Enter/Espacio activan el botón enfocado. X solicita `dismiss`. Escape solicita `escape`, también con foco fuera de la caja, salvo `event.defaultPrevented`. El anfitrión coordina overlays y evita varios listeners que respondan a la misma tecla. No inferir navegación o cierre modal desde la apariencia del Snackbar.

**SNACKBAR-RESTORE-01.** Cuando el foco entró desde otro elemento, se conserva ese destino. Al cerrar, solo si el foco sigue dentro y el destino previo continúa conectado, se devuelve allí. Si el foco está fuera, no se fuerza un salto. El anfitrión mantiene destinos válidos y resuelve cualquier desmontaje propio; no prometer recuperación hacia elementos eliminados.

### Ubicación, ancho y superficie

**SNACKBAR-PLACEMENT-01.** Centrar respecto al **viewport**, a **24 px del borde inferior** de la superficie, sin incluir sombra. El Sidebar no cambia el centro. No sumar otra vez el padding de App Shell, centrar solo respecto al panel principal ni moverlo a otra esquina. Coordinar con Floating Actions mediante `FEEDBACK-BULK-SELECTION-001`.

**SNACKBAR-WIDTH-01.** Referencia 440 px; rango nativo 320–616 px y altura adaptable. React puede bajar de 320 en un viewport muy estrecho para conservar espacio disponible. Preparar y verificar el mensaje real y etiquetas largas. Usar stacked antes de forzar la lectura; si necesita explicación extensa o decisión, usar feedback contextual.

**SNACKBAR-SURFACE-01.** Conservar superficie oscura y aliases oficiales en Contable, Administrativo, Servicios y Personas. Text Inverse y Ghost Inverse se eligen por ese fondo inmediato; no por un modo global ni por gravedad. No fabricar un Snackbar blanco: la mención de superficie clara en app oscura sigue `UNRESOLVED` sin espécimen autorizado. Los tokens de los controles conservan sus namespaces.

### Accesibilidad y límites

**SNACKBAR-A11Y-01.** Región de texto persistente `role=status`, `aria-live=polite`, `aria-atomic=true`, independiente de los botones. Anuncia el mensaje completo y queda vacía con notification=null. No cambiar a alert para compensar una mala elección de patrón. Evitar confirmaciones redundantes que saturen anuncios.

**SNACKBAR-LIMIT-01.** Conservar nombres accesibles, teclado y anillo de los controles. La limitación documentada de Text Inverse Pressed en Administrativo (~4.44:1) sigue vigente; no recolorear mediante overrides ni afirmar AA global. Las pruebas DOM, de foco y temporizador del PDF no son pruebas de voz con lector de pantalla ni validación Figma nueva.

## Uso React controlado

```tsx
// La pantalla aporta una operación real a action.onSelect si decide ofrecerla.
const [notification, setNotification] = useState<SnackbarNotification | null>(null);

function reportConfirmedSave(occurrenceId: string) {
  setNotification({id: occurrenceId, message: 'Se guardaron los cambios.'});
}

<Snackbar notification={notification} onDismiss={(id, reason) => {
  setNotification(current => current?.id === id ? null : current);
}} />
```

Importar `Snackbar` y `SnackbarNotification` desde el export oficial; el fragmento requiere React/useState y un resultado confirmado del anfitrión. El guard por ID evita que un cierre de una ocurrencia anterior retire la actual. No es una llamada de guardado ni una API remota.

## Registro para las skills y aceptación

Resolver `SNACKBAR-001`, contrato, esta guía, Button Text Inverse, Icon Button Ghost Inverse y patrones. Registrar hecho confirmado, ID por ocurrencia, texto, layout, icono, acción/reversibilidad, cierre, duración derivada, pausa, anuncio, foco, viewport, tema y coexistencia con otras capas. No inventar props o capacidades Figma desde el comportamiento React.

Comprobar dos layouts y cuatro temas; icono inicialmente apagado; acción opcional y cierre obligatorio con acción; estilos inverse; 6/10 s, pausa/restante, ID nuevo/reemplazo sin cola; no autofocus, Tab/Enter/Espacio, Escape prevenible dentro/fuera y retorno condicionado; ancho reducido, dos líneas y anuncio completo; null conserva región. Separar evidencia previa del PDF de verificaciones nuevas de documentación.

## Description exacta

SNACKBAR-001 · Confirmación temporal de una acción reciente que puede dejarse pasar. Inline para una línea y acción corta; stacked para dos líneas o CTA largo. Sin título, severidades o loading. Icono Fill 20 opcional apagado. Acción única Text Small Inverse y cierre Ghost Small Inverse; con acción el cierre permanece. Web: viewport abajo al centro a 24 px, una ocurrencia visible sin cola, 6 s o 10 s con acción y pausa de tiempo restante por puntero/foco. Aparecer conserva foco; Escape prevenible y retorno condicionado al cerrar. Errores o lectura necesaria usan contexto persistente; coordinar con Floating Actions a 32 px sin superponer.
