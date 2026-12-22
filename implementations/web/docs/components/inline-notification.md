# Inline Notification · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `INLINE-NOTIFICATION-001` · API local 0.1.0 · categoría feedback.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/inline-notification.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

### Intención y elección

**INLINE-INTENT-01.** Usar un aviso persistente junto al contenido afectado cuando su explicación, condición o recuperación siga siendo relevante para la tarea. Si desaparecer sin lectura impediría comprender el resultado o resolver algo, no depender de Snackbar. La familia no tiene temporizador nativo.

| Situación | Haz | Evita |
|---|---|---|
| Hay movimientos por conciliar | Aviso junto a la revisión del periodo, con siguiente paso concreto. | Mensaje flotante que desaparece antes de resolver. |
| No se guardaron los cambios | Explicar la falla, conservar datos y ofrecer recuperación real. | Anunciar éxito al hacer clic o retirar automáticamente el error activo. |
| Un campo tiene formato incorrecto | Error junto al input; resumen contextual si hay varios. | Reemplazar errores de campo por una caja general sin localización. |
| Guardado confirmado, sin condición pendiente | Resolver [Snackbar](../../../../specs/components/snackbar.contextual-usage.amendment.v1.0.0.md) si basta una confirmación temporal. | Mantener avisos redundantes que desplazan el contenido. |
| Evento de sistema fuera del contexto visible | Resolver [Toast](../../../../specs/components/toast.contract.v1.0.0.md), según su contrato existente. | Convertir un aviso local en una pila o trasladar loading de Toast a esta familia. |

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

**INLINE-ISOTIPO-02.** Figma expone Indicator `source=icon|isotipo` y swaps Icon/Isotipo. React recibe `{src,alt}` con recurso oficial y nombre del producto. La imagen no se vuelve acción ni punto de foco. Los helpers son internos; este uso no crea un export público Logos o una galería web nueva. Recursos verificados: [Contabilidad](../../../../sources/assets/inline-notification/isotipo-contabilidad.svg) y [XML en línea](../../../../sources/assets/inline-notification/isotipo-xml-en-linea.svg).

### Tamaño, alineación y App Shell

**INLINE-LAYOUT-01.** Conservar una fila sin wrap de sus hijos principales: **Content → CTA → Dismiss**, todos centrados verticalmente y con gap de 16 px entre hijos visibles. Content es Fill; texto Hug en altura; CTA y cierre conservan su tamaño. El indicador se centra con respecto al texto. Ocultar CTA no reserva ancho ni crea una fila vacía. No usar el layout vertical inicial ni la alineación inferior histórica.

**INLINE-WIDTH-01.** Referencia 602 px, mínimo 320 px y altura adaptable. A 320 px CTA y cierre permanecen a la derecha; el texto puede quedar estrecho y crecer mucho en altura. Dar ancho suficiente y redactar con brevedad; no reducir tipografía, escalar controles ni inventar un breakpoint que apile el CTA. Sin recortes no significa buena lectura. Si el contenedor no admite el mínimo, revisar el patrón de presentación.

**INLINE-SHELL-01.** Ubicar dentro del área de contenido y junto a la sección, formulario o colección que explica. Conservar Section Header, espacios y anatomía de App Shell; no colocar errores locales en Header global ni usar el aviso como barra de selección. Para feedback con Floating Actions, aplicar `FEEDBACK-BULK-SELECTION-001`.

### Estados, temas y accesibilidad

**INLINE-STATE-01.** La familia no ofrece ejes globales loading, disabled, selected o size small/medium/large. Estados de interacción pertenecen a los controles anidados y no crean un estado de toda la caja. Focus indica navegación de teclado (Tab/Shift+Tab); no lo forzar por hover, clic, selección o aparición del aviso. Input conserva su foco de edición propio.

**INLINE-A11Y-01.** Neutral/info/success usan `role=status`; warning/error usan `role=alert` en el bloque de texto. CTA y Dismiss quedan fuera de ese bloque. Evitar remontar avisos idénticos continuamente. El glyph es decorativo; el isotipo lleva alt del producto. Mantener orden visual y recorrido de teclado coherentes, enlaces reales y nombres accesibles.

**INLINE-THEME-01.** Contable, Administrativo, Servicios y Personas conservan aliases oficiales y significado. No recolorear para crear severidades. La excepción de contraste del indicador warning de aproximadamente 2.962:1 sigue documentada; no se corrige con overrides ni acredita AA global. No trasladar esa excepción a todo el texto o a otra familia.

## Uso sin backend

Aviso persistente junto al contenido. Cinco tipos; CTA Secondary small opcional apagado, centrado entre Content y Dismiss. Icono o Isotipo oficial proporcional ≤32×32. El anfitrión conecta CTA, href, cierre y foco; no hay temporizador.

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

export function InlineNotificationExample() {
  const [show,setShow]=useState(true);
  const [showCta,setShowCta]=useState(false);
  const [ctaActivations,setCtaActivations]=useState(0);
  const [isotipo,setIsotipo]=useState<{src:string;alt:string}>();
  const cta={showCta,ctaLabel:'Ver detalles',onCta:()=>setCtaActivations(count=>count+1),isotipo};
  return <div id="demo-inline-notification" className="my-4 grid max-w-[602px] gap-3">
    <Checkbox label="Mostrar CTA de las notificaciones" showLabel selected={showCta} onSelectedChange={setShowCta}/>
    <div className="flex flex-wrap gap-2">
      <Button variant="text" size="small" label="Ícono de estado" onClick={()=>setIsotipo(undefined)}/>
      <Button variant="text" size="small" label="Isotipo Contabilidad" onClick={()=>setIsotipo({src:'/assets/inline-notification-isotipo-contabilidad.svg',alt:'Contabilidad'})}/>
      <Button variant="text" size="small" label="Isotipo XML en línea" onClick={()=>setIsotipo({src:'/assets/inline-notification-isotipo-xml-en-linea.svg',alt:'XML en línea'})}/>
    </div>
    <Button id="demo-inline-restore" variant="secondary" label="Mostrar aviso informativo" onClick={()=>setShow(true)}/>
    {show&&<InlineNotification {...cta} type="info" title="Actualización disponible"
      description="Consulta el historial de la revisión." link={{href:'#demo-inline-details',label:'Ver historial'}}
      dismissLabel="Cerrar aviso informativo"
      onDismiss={()=>{setShow(false);document.getElementById('demo-inline-restore')?.focus();}}/>}
    <InlineNotification {...cta} type="neutral" title="Resumen" description="Los datos corresponden al periodo seleccionado."/>
    <InlineNotification {...cta} type="success" title="Conciliación completa" description="Puedes continuar con la siguiente revisión."/>
    <InlineNotification {...cta} type="warning" title="Revisión pendiente" description="Hay comprobantes que requieren atención."/>
    <InlineNotification {...cta} type="error" title="Archivo pendiente" description="Adjunta el archivo para completar el registro." showDismiss={false}/>
    <p id="demo-inline-cta-result" role="status">Activaciones locales de CTA: {ctaActivations}</p>
    <p id="demo-inline-details">Historial de revisión del catálogo.</p>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [inline-notification.tsx](../../src/components/inline-notification.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type InlineNotificationType = keyof typeof glyphs;

export interface InlineNotificationProps {
  type?: InlineNotificationType;
  title?: string;
  description?: string;
  link?: {label: string; href: string};
  showTitle?: boolean;
  showDescription?: boolean;
  showIcon?: boolean;
  showDismiss?: boolean;
  onDismiss?: () => void;
  dismissLabel?: string;
  /** Shows the optional Secondary action between the content and Dismiss. */
  showCta?: boolean;
  ctaLabel?: string;
  onCta?: () => void;
  /** Official product Isotipo; aspect ratio is preserved within 32 by 32 px. */
  isotipo?: {src: string; alt: string};
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
InlineNotification: {type='neutral',title,description,link,showTitle=true,showDescription=true,
  showIcon=true,showDismiss=true,onDismiss,dismissLabel='Cerrar notificación',
  showCta=false,ctaLabel='Ver detalles',onCta,isotipo,className}: InlineNotificationProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Contenido, indicador, cierre y un único CTA opcional de anatomía fija; Show CTA controla visibilidad, no una región abierta. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [inline-notification.contract.v1.0.0.md](../../../../specs/components/inline-notification.contract.v1.0.0.md) · SHA-256 `2c7ca9a3e865111449508ef594fbd371f9c6da81b2f3b7ce8613b75c9c15c9a1`.
- [forms.app-shell.amendment.v1.0.0.md](../../../../specs/patterns/forms.app-shell.amendment.v1.0.0.md) · SHA-256 `b7fdfdfacfff174dfb024e9bd397300aa5f48ea7fcae35977f05f3bc68b36788`.
- [inline-notification.cta.amendment.v1.0.0.md](../../../../specs/components/inline-notification.cta.amendment.v1.0.0.md) · SHA-256 `c20572c35ee4ecd3bd156170679aace532a16a147cf36e138092354fbea57c9d`.
- [inline-notification.layout-isotipo.amendment.v1.0.0.md](../../../../specs/components/inline-notification.layout-isotipo.amendment.v1.0.0.md) · SHA-256 `25b879b829fd04d6fbf6887d455e54322f12e0ab6373de6f4a300e3e258f0200`.
- [inline-notification.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/inline-notification.contextual-usage.amendment.v1.0.0.md) · SHA-256 `61ab685859d8687bc76e85dfd8e58a301211a9980b08f31d120fcbf7d252df65`.
- [feedback.contextual-temporary.amendment.v1.0.0.md](../../../../specs/patterns/feedback.contextual-temporary.amendment.v1.0.0.md) · SHA-256 `cc41018c107b8c934a9057ffabc7405735537c365746d050e0914d5a3d9a4127`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/inline-notification.layout-isotipo.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
