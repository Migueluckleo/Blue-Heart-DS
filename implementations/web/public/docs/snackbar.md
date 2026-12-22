# Snackbar · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `SNACKBAR-001` · API local 0.1.0 · categoría retroalimentación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/snackbar.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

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

## Uso sin backend

Confirma un resultado reciente ya terminado. Inline/stacked; Text Small Inverse y cierre Ghost Small Inverse obligatorio con acción. Viewport abajo al centro a 24 px; 6/10 s, pausa del restante y reemplazo por ID sin cola. Coordinar con Floating Actions a 32 px mediante contexto o secuencia.

```tsx
'use client';

import { useRef, useState } from 'react';
import { Button, Snackbar, type SnackbarNotification } from '@/index';

export function SnackbarExample() {
  const sequence = useRef(0);
  const [notice, setNotice] = useState<SnackbarNotification | null>(null);

  function show(layout: 'inline' | 'stacked') {
    const id = String(++sequence.current);
    if (layout === 'inline') {
      setNotice({ id, layout, message: 'Póliza P-0042 guardada como borrador.' });
      return;
    }
    setNotice({
      id, layout, showIcon: true,
      message: 'La póliza P-0042 se guardó como borrador y puedes continuar editándola desde el historial.',
      action: {
        label: 'Deshacer',
        onSelect: () => setNotice({ id: String(++sequence.current), message: 'Se deshizo el último cambio.' }),
      },
    });
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="small" label="Mostrar inline" onClick={() => show('inline')}/>
        <Button variant="secondary" size="small" label="Mostrar stacked" onClick={() => show('stacked')}/>
      </div>
      <Snackbar notification={notice} onDismiss={id => setNotice(current => current?.id === id ? null : current)}/>
    </>
  );
}
```

Ejemplo compilado en [examples/snackbar.tsx](../../src/examples/snackbar.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [snackbar.tsx](../../src/components/snackbar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type SnackbarLayout = 'inline' | 'stacked';

export type SnackbarDismissReason = 'timeout' | 'escape' | 'dismiss';

export interface SnackbarNotification {
  /** Use a fresh ID for each occurrence. The new ID replaces the current notification. */
  id: string;
  message: string;
  layout?: SnackbarLayout;
  showIcon?: boolean;
  icon?: Icon;
  showDismiss?: boolean;
  action?: {
    label: string;
    onSelect: () => void;
  };
}

export interface SnackbarProps {
  notification: SnackbarNotification | null;
  onDismiss: (id: string, reason: SnackbarDismissReason) => void;
}

```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Snackbar: { notification, onDismiss }: SnackbarProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Mensaje y controles con anatomía fija. Ícono intercambiable y un solo CTA tipado. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [snackbar.contract.v1.0.0.md](../../../../specs/components/snackbar.contract.v1.0.0.md) · SHA-256 `321f7cc09127ba770ce6b170db2290eb851405b43b1aab1c76a2e22f5c483b08`.
- [snackbar.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/snackbar.contextual-usage.amendment.v1.0.0.md) · SHA-256 `495153b6d75e446ede9cec4049b246945f98e37adb781f53e94e635a97dc4233`.
- [feedback.contextual-temporary.amendment.v1.0.0.md](../../../../specs/patterns/feedback.contextual-temporary.amendment.v1.0.0.md) · SHA-256 `cc41018c107b8c934a9057ffabc7405735537c365746d050e0914d5a3d9a4127`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/snackbar.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
