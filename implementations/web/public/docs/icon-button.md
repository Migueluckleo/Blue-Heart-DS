# Icon Button · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `ICON-BUTTON-001` · API local 0.1.0 · categoría acción.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/icon-button.contextual-usage.amendment.v1.0.1.md#guía-semántica-normativa).

### Elegir acción, jerarquía y contenido

**ICON-INTENT-01.** Usar para una acción reconocible sin texto visible cuando icono y contexto permiten identificar efecto y objeto: Ver comprobante F-1041, Editar comprobante F-1041, Cerrar detalle. Mantener orden entre registros. Si la acción es ambigua, poco frecuente o necesita explicar consecuencias, priorizar Button con Label visible; una operación fiscal crítica no se explica solo con Trash o X.

**ICON-NAME-01.** `label` accesible obligatorio, con verbo y objeto; no «icono», «botón» o nombre SVG. En alternancia conservar nombre estable y comunicar aria-pressed. Tooltip es complemento accesible por foco y puntero, no único nombre ni lugar de una condición imprescindible. No hay Tooltip automático.

| Variant | Cuándo usar | Evita |
|---|---|---|
| primary | Acción iconográfica principal reconocible de la región. | Varias acciones primary compitiendo o usar selected. |
| secondary | Acción complementaria o alternancia con superficie reconocible. | Comunicar alternancia solo por color. |
| ghost | Acción discreta de barra, fila o cierre, con estructura aportada por el contexto; admite alternancia. | Esconder una acción que requiere texto o reemplazar navegación por selected. |
| danger | Operación destructiva con objeto y confirmación/recuperación según el flujo. | Dot, selected o icono ambiguo para una decisión crítica. |

**ICON-CONTENT-01.** Un glyph centrado Phosphor Light, intercambiable desde la API oficial. Bell es el valor inicial, no el icono de toda acción. Sin Label visible, iconos laterales, href, loading, touchTargets ni Slots arbitrarios propios. Un caret no implementa menú; el anfitrión aporta apertura y datos. Navegación Sidebar/Chat Rail conserva su familia y destino.

### Small, medium y large

| Size React/Figma | Control / glyph | Contexto y Dot |
|---|---|---|
| small | 32×32 / 16 px | Acciones repetidas de fila o barra compacta de escritorio, con separación y nombres claros. Dot notification 8 px sin número. |
| medium | 40×40 / 20 px | **Tamaño predeterminado** en Figma y React. Densidad normal, coherente con controles vecinos. Dot count medium, alto 16 px. |
| large | 48×48 / 24 px | Composición que necesita esa escala, como acciones del Header. Dot count large, alto 20 px. |

**ICON-SIZE-01.** El tamaño predeterminado es `medium`; declara `small` o `large` cuando el contexto o una receta lo pidan. Tamaño no expresa prioridad ni severidad. La API usa medium, no middle. Para uso táctil, medium/small necesitan objetivo activable real ampliado o elegir large. Padding de un wrapper no garantiza activación en toda esa área; no inventar prop touchTargets. Conservar radio 8 y centrado; no reducir el control para encajar más acciones.

### Default, Hover, Pressed, Focus, Disabled y Selected

**ICON-STATE-01.** Default es reposo; Hover acompaña al puntero; Pressed es transitorio durante presión. No equivalen a éxito, guardado ni opción activada. El anfitrión ejecuta la operación y comunica su resultado.

**ICON-SELECTED-01.** Selected persistente es un eje separado, solo secondary/ghost. Controlarlo desde el anfitrión y comunicar aria-pressed para alternancias como Fijar vista. No activar selected por foco ni por notificación. Primary/danger no ofrecen ese eje.

**ICON-FOCUS-01.** Mostrar Focus al navegar con teclado, como Tab/Shift+Tab, usando focus-visible. No por Hover ni como halo permanente tras clic. Mantenerlo independiente de selected. El anillo conserva trazo 2 px, radio 12, caja control+8 y extensión de 4 px alrededor. Dejar espacio sin recortes. `previewState` sirve para revisar estados en catálogo, no para gestionar foco del producto.

**ICON-DISABLED-01.** Disabled bloquea activación; selected, si estaba activo, conserva su valor. Explicar indisponibilidad si se necesita para continuar; no esconder motivo solo en Tooltip. No confundir disabled con loading. Enter/Espacio activa un botón nativo habilitado; menús y diálogos requieren relaciones, gestión y retorno de foco del anfitrión. No atrapar foco en una barra no modal.

### Ghost default e Inverse

**ICON-SURFACE-01.** Elegir por el fondo inmediato: Ghost default sobre claro e inverse sobre oscuro, incluso si el resto de la pantalla es claro. Para cerrar aviso oscuro, Ghost Inverse + X + «Cerrar aviso de exportación lista». Cierra ese aviso; no revierte la exportación. No activar Inverse globalmente por el tema de la aplicación ni aplicarlo sobre blanco o cualquier color de marca sin revisar la superficie real.

**ICON-SURFACE-02.** Inverse es un eje de Ghost, no quinta variante ni nueva jerarquía. `surface` opcional inicia default y solo se aplica a ghost; las demás variantes usan base. No repintar glyph/fondo/anillo para simularlo. Conserva tamaños, swap, Dot y comportamiento. Ghost suma 60 combinaciones (30 default +30 inverse); familia total 120: primary15 +secondary30 +ghost60 +danger15.

**ICON-INVERSE-STATE-01.** Reposo libre transparente con icono claro; Hover y Pressed usan recetas oscuras propias. Selected usa fondo de acento claro e icono oscuro, y Hover seleccionado fondo neutral claro. Focus usa acento del modo: Contable azul, Administrativo verde, Servicios naranja y Personas morado. Disabled conserva su receta y semántica. No fijar azul en todos los temas ni usar selected para destacar un cierre. Los nueve tokens y sus aliases se delegan a la enmienda Inverse; no se duplican valores editables aquí.

### Show badge y Dot

**ICON-DOT-01.** Show badge corresponde a Dot, no Badge. Inicia apagado. Large=count/large; medium=count/medium; small=notification/small sin número. Danger suprime el indicador. Inverse no cambia su receta a white ni ofrece badgeColor. El Dot es decorativo y no añade foco; el nombre accesible anuncia cualquier conteo relevante.

**ICON-DOT-02.** badgeCount y badgeMaxCount son textos independientes. badgeMaxCount elige count-expand en medium/large, sin conversión automática de 100 a 99+. El contador crece a la izquierda; un texto largo puede cubrir el glyph. Revisar reconocimiento: si falla, definir un límite real con count-expand o usar otro resumen; no reducir texto ni cambiar anclaje. Abrir notificaciones no acredita lectura. Una acción explícita puede limpiar señal y actualizar nombre; definir política del anfitrión.

## Uso sin backend

Alterna notificaciones con teclado y comprueba el nombre accesible. En una superficie oscura usa Ghost con surface="inverse" y verifica los cinco estados. El tamaño predeterminado es medium (40 px). Reserva small para controles locales de menor jerarquía y declara el tamaño que fije una receta.

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ImageSquareIcon } from '@phosphor-icons/react/dist/csr/ImageSquare';
import { GearIcon } from '@phosphor-icons/react/dist/csr/Gear';
import { PencilSimpleIcon } from '@phosphor-icons/react/dist/csr/PencilSimple';
import { EyeIcon } from '@phosphor-icons/react/dist/csr/Eye';
import { QuestionIcon } from '@phosphor-icons/react/dist/csr/Question';
import { CheckCircleIcon } from '@phosphor-icons/react/dist/csr/CheckCircle';
import { Button, buttonSizes, buttonVariants, Dot, Radio, RadioGroup, Toggle, Tooltip, LinearProgress, Checkbox, FileUpload, Search, BreadcrumbItem, Breadcrumb, MenuItem, TopBar, IconButton, Sidebar, Badge, Avatar, AvatarGroup, CompanySelector, UserSelector, HeaderActions, Header, Input, SectionHeader, AppShell, AppShellGridItem, Chat, ChatSidebar, ChatSidebarSection, ChatHistoryItem, UserMessage, type ChatSidebarProps, Pagination, PaginationItem, Tabs, TextArea, DropdownField, InlineNotification, Chip, Table, TableCell, TableCaptureCell, Stepper, type StepperOrientation, type DropdownEntry, type AppShellBodyLayout, type InputSize, type InputStatus, type CheckboxSelection, type FileUploadState, Loader, loaderColors, loaderSizes, type ButtonState } from '@/index';

const states: ButtonState[] = ['default', 'hover', 'pressed', 'focus', 'loading', 'disabled'];

export function IconButtonExample() {
  const [selected, setSelected] = useState(false);
  const [inverseSelected, setInverseSelected] = useState(false);
  return <div className="my-4 flex flex-wrap items-center gap-6">
    <IconButton id="demo-icon-button" variant="secondary" label="Alternar notificaciones" selected={selected}
      showBadge badgeCount="7" onClick={() => setSelected(value => !value)}/>
    <IconButton id="demo-icon-button-disabled" variant="ghost" label="Notificaciones no disponibles" disabled/>
    <div className="flex flex-wrap items-center gap-3 rounded-lg p-4" style={{backgroundColor:'var(--neutral-maximum)'}}>
      <IconButton variant="ghost" surface="inverse" size="small" label="Abrir avisos" showBadge/>
      <IconButton variant="ghost" surface="inverse" size="medium" label="Alternar avisos en superficie oscura"
        selected={inverseSelected} showBadge badgeCount="7" onClick={() => setInverseSelected(value => !value)}/>
      <IconButton variant="ghost" surface="inverse" label="Avisos no disponibles" disabled/>
    </div>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [icon-button.tsx](../../src/components/icon-button.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type IconButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export type IconButtonSurface = 'default' | 'inverse';

export type IconButtonSize = 'small' | 'medium' | 'large';

export type IconButtonState = 'default' | 'hover' | 'pressed' | 'focus' | 'disabled';

export type IconButtonProps = Omit<ComponentPropsWithoutRef<'button'>,
  'children' | 'type' | 'aria-label' | 'aria-pressed' | 'onFocus' | 'onBlur' |
  'onPointerEnter' | 'onPointerLeave' | 'onPointerDown' | 'onPointerUp' | 'onPointerCancel'> & {
  label: string;
  variant?: IconButtonVariant;
  /** Ghost can use inverse on dark surfaces. Other variants use default. */
  surface?: IconButtonSurface;
  size?: IconButtonSize;
  selected?: boolean;
  icon?: Icon;
  showBadge?: boolean;
  badgeCount?: string;
  badgeMaxCount?: string;
  previewState?: Exclude<IconButtonState, 'disabled'>;
};
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
IconButton: {label, variant = 'primary', surface = 'default', size = 'medium', selected, icon: Glyph = BellIcon,
  showBadge = false, badgeCount, badgeMaxCount, disabled = false, previewState, className, ...attrs}: IconButtonProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Glyph intercambiable y Dot son partes fijas. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [icon-button.contract.v1.0.0.md](../../../../specs/components/icon-button.contract.v1.0.0.md) · SHA-256 `7a97ed6a39e3675c4337c24119d0d949b1416eb4306dfe134554d0f8a0e0db63`.
- [tables-pagination-selection.amendment.v1.0.0.md](../../../../specs/patterns/tables-pagination-selection.amendment.v1.0.0.md) · SHA-256 `e72825cdddb887203fb061fb09c14847a39c08ed2c0ff9f26bcc1b5fe0558326`.
- [icon-button.ghost-inverse.amendment.v1.0.0.md](../../../../specs/components/icon-button.ghost-inverse.amendment.v1.0.0.md) · SHA-256 `4446963f3931f2f0f79dd463f435fd05f32dbc6699f9258b0f1b3a720c340777`.
- [icon-button.contextual-usage.amendment.v1.0.1.md](../../../../specs/components/icon-button.contextual-usage.amendment.v1.0.1.md) · SHA-256 `568a4afec2639b6138dfd878367f5a48659aef093c70d4c0dc4354b4a02d72d0`.
- [dot-icon-button.signals-actions.amendment.v1.0.0.md](../../../../specs/patterns/dot-icon-button.signals-actions.amendment.v1.0.0.md) · SHA-256 `467f7395b693f09b9afc4d4f26acb7f0a086de04b5496bc7647be75c7d4e39e6`.
- [buttons.actions.amendment.v1.0.1.md](../../../../specs/patterns/buttons.actions.amendment.v1.0.1.md) · SHA-256 `7046096b361910dc684abff60a20f3b7f823a86210957bc981be2c1d92016816`.
- [desktop-control-sizing.amendment.v2.0.0.md](../../../../specs/patterns/desktop-control-sizing.amendment.v2.0.0.md) · SHA-256 `4dbfcebf2b244558135330e934e7604fd13e9f5754e6c7b4ec9648da380835ce`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/sidebar-chain.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
