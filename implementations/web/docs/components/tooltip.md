# Tooltip · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `TOOLTIP-001` · API local 0.1.0 · categoría ayuda.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/tooltip.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Dar ayuda breve y complementaria sobre un disparador que ya tiene nombre accesible.

Usar para ampliar un icono o explicar algo opcional. Una instrucción necesaria, error o condición de bloqueo debe permanecer visible; contenido interactivo requiere otro patrón.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| TOOLTIP-001-USE-INTENT-01 | Ampliar un control ya identificado | Tooltip | Da información breve y opcional, sin sustituir el nombre del disparador. |
| TOOLTIP-001-USE-INTENT-02 | Explicar un requisito obligatorio | Texto visible / Helper | La persona debe conocerlo sin descubrir una burbuja. |
| TOOLTIP-001-USE-INTENT-03 | Mostrar acciones o un formulario | Patrón interactivo del producto | La burbuja actual no aloja botones, enlaces ni foco propio. |
| TOOLTIP-001-USE-INTENT-04 | Avisar de un resultado | Snackbar, Toast o Inline Notification según alcance | La aparición no depende del hover sobre un disparador. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| TOOLTIP-001-USE-PART-01 | Disparador externo | Conserva nombre, foco y acción propios. | No nombrar el control Icono y confiar en el Tooltip. |
| TOOLTIP-001-USE-PART-02 | Burbuja simple | Una frase que complementa el contexto. | No convertirla en un párrafo de instrucciones obligatorias. |
| TOOLTIP-001-USE-PART-03 | Burbuja rich | Título breve y descripción opcionalmente más explicativa. | No usar el título como otra acción. |
| TOOLTIP-001-USE-PART-04 | Arrow | Relaciona visualmente burbuja y disparador según anclaje. | No elegir start/end por jerarquía. |
| TOOLTIP-001-USE-PART-05 | Región descriptiva | El ID vincula aria-describedby cuando corresponde. | No duplicar IDs ni enfocar la burbuja. |

### Variantes, tamaños, superficie e iconos

24 combinaciones: simple/rich × top/bottom/left/right × arrow start/center/end. Simple usa una frase; rich agrega título y descripción breve. Body máximo 240 px según fuente, con altura por texto. La flecha se elige por el anclaje, no por importancia.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| TOOLTIP-001-USE-CONFIG-01 | simple | Una pista breve, por ejemplo Ver historial. | No repetir una etiqueta visible sin aportar nada si el espacio ya es claro. |
| TOOLTIP-001-USE-CONFIG-02 | rich | Una explicación opcional con título y descripción concisa. | No crear una tarjeta con decisiones interactivas. |
| TOOLTIP-001-USE-CONFIG-03 | top | Espacio libre sobre el disparador y relación visual clara. | No cortar contra el borde superior. |
| TOOLTIP-001-USE-CONFIG-04 | bottom | La lectura debajo es viable y no tapa el próximo objetivo. | No asumir que la librería hace flipping automático. |
| TOOLTIP-001-USE-CONFIG-05 | left / right | Contenido lateral cuando el eje vertical está ocupado o la receta lo prescribe. | No cubrir otro control que la persona necesita activar. |
| TOOLTIP-001-USE-CONFIG-06 | arrow=start / center / end | Alinear la punta con el anclaje real dentro de la ubicación elegida. | No mantener center si la burbuja se desplazó y ya no apunta al disparador. |
| TOOLTIP-001-USE-CONFIG-07 | hidden=true | No debe mostrarse ni anunciarse la descripción en esa fase. | No dejar una ayuda invisible como única información para continuar. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| TOOLTIP-001-USE-COPY-01 | Icono | Ver historial | El disparador ya tiene un nombre comprensible. |
| TOOLTIP-001-USE-COPY-02 | Importante | Historial de cambios | Un título rich identifica qué amplía. |
| TOOLTIP-001-USE-COPY-03 | Aquí debes corregir el RFC | Ayuda visible junto al RFC | Una instrucción necesaria sale del Tooltip y queda vinculada al dato. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| TOOLTIP-001-USE-STATE-01 | Reposo | El disparador es comprensible sin burbuja. | Mantener el contenido oculto fuera del contexto de ayuda. |
| TOOLTIP-001-USE-STATE-02 | Hover deliberado | El host puede abrir tras unos 300 ms. | No crear destellos al atravesar accidentalmente el control. |
| TOOLTIP-001-USE-STATE-03 | Foco de teclado | La ayuda se hace disponible sin exigir puntero. | Conservar el foco en el disparador; no añadir otro Tab. |
| TOOLTIP-001-USE-STATE-04 | Escape | El host cierra la ayuda sin activar el control. | No borrar el valor o cambiar de vista. |
| TOOLTIP-001-USE-STATE-05 | Salir del contexto | El host decide cierre sin impedir leer contenido al mover el puntero según el patrón acordado. | No hacer desaparecer la ayuda antes de poder consultarla. |
| TOOLTIP-001-USE-STATE-06 | Borde / scroll | Cambió el espacio o la posición del disparador. | Recalcular anclaje desde el host; la API no trae portal, colisión ni flip automático. |

#### Comportamiento que ya ofrece la implementación

El componente solo dibuja la burbuja y hidden. El anfitrión abre con foco o tras unos 300 ms de hover, conserva foco del disparador, cierra con Escape y resuelve colisiones con bordes. No existe portal, flipping o posicionamiento automático en esta API.

#### Teclado, foco y acceso

role=tooltip e id real, con aria-describedby desde el disparador cuando corresponda. No incluir botones, enlaces o foco dentro. Ofrecer acceso alternativo en táctil si la ayuda importa. No depender del tooltip como único nombre.

### Patrones de producto

<a id="tooltip-001-pattern-01"></a>

#### TOOLTIP-001-PATTERN-01 · Icono de historial en una barra

**Cuándo usar.** Un Icon Button reconocible tiene nombre accesible Ver historial.

**Antes de interactuar.** Decidir si aporta una ampliación y dar a la burbuja un ID único; el control sigue siendo el único objetivo de foco.

**Interacción.** El host abre en foco o hover deliberado y coloca la burbuja en un lado que no tape la acción vecina.

**Resultado.** Al activar el icono se abre el historial real; la burbuja no ejecuta ni confirma la navegación.

**Error y recuperación.** Escape solo cierra la ayuda y conserva control y contexto; un error del historial se comunica en su región.

**Teclado y foco.** Tab continúa por los controles y no entra en el Tooltip; el nombre accesible no depende de que la burbuja exista.

**Evita.** Usar Tooltip como único nombre, robar foco o colocar una CTA dentro de la descripción.

<a id="tooltip-001-pattern-02"></a>

#### TOOLTIP-001-PATTERN-02 · Ayuda opcional cerca del borde

**Cuándo usar.** Un control al final del panel tiene poco espacio hacia la derecha.

**Antes de interactuar.** Medir el rectángulo del disparador y el espacio disponible; considerar left o una posición vertical autorizada.

**Interacción.** El host ajusta placement y arrow coherentemente al abrir y tras scroll relevante.

**Resultado.** La descripción permanece legible dentro del viewport sin recortar información ni cubrir el siguiente objetivo.

**Error y recuperación.** Si en táctil la ayuda no se descubre, ofrecer información equivalente por una vía accesible de producto.

**Teclado y foco.** No exigir hover ni enfoque de un botón disabled para conocer una restricción crítica.

**Evita.** Suponer que placement=right resuelve colisiones o esconder validación obligatoria en una burbuja fugaz.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| TOOLTIP-001-USE-LAYOUT-01 | Máximo de cuerpo | Conservar el máximo 240 px de fuente y permitir alto por contenido. | No convertirlo en una tarjeta ancha de lectura obligatoria. |
| TOOLTIP-001-USE-LAYOUT-02 | Coordenadas | Placement describe la burbuja; el host aporta posición real y apilado. | No asumir que la propiedad posiciona respecto a cualquier elemento automáticamente. |
| TOOLTIP-001-USE-LAYOUT-03 | Zoom / scroll | Reevaluar bordes y anclaje cuando cambia el espacio visible. | No dejar la punta separada de su control. |
| TOOLTIP-001-USE-LAYOUT-04 | Superficie | La receta oscura de Tooltip no instala un modo oscuro global. | No reutilizar sus colores como variante inverse de otras familias. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Disparador, apertura/cierre, anclaje, espacio disponible, hover/foco, teclado y comportamiento táctil.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Requerida en su caso: `string` | Identidad requerida de la burbuja para describir el disparador; no es el id del botón. |
| `label` | Opcional: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `title` | Opcional: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `type` | Opcional: `'simple' \| 'rich'` | Variante oficial por intención y configuración descritas arriba; no inventar combinaciones por similitud. |
| `placement` | Opcional: `'top' \| 'bottom' \| 'left' \| 'right'` | top/bottom/left/right según espacio real; el host posiciona. |
| `arrow` | Opcional: `'start' \| 'center' \| 'end'` | start/center/end para alinear la flecha con el disparador. |
| `hidden` | Opcional: `boolean` | Solo visibilidad; el host controla foco/hover/Escape y evita anunciar contenido oculto. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **19 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `tooltip/color/arrow/inverse` | Roles de contenido/estado/superficie. |
| `tooltip/color/bg/inverse` | Roles de contenido/estado/superficie. |
| `tooltip/color/text/inverse` | Roles de contenido/estado/superficie. |
| `tooltip/font/family` | Escala y tipografía de receta. |
| `tooltip/font/line-height-description` | Escala y tipografía de receta. |
| `tooltip/font/line-height-label` | Escala y tipografía de receta. |
| `tooltip/font/regular` | Escala y tipografía de receta. |
| `tooltip/font/semibold` | Escala y tipografía de receta. |
| `tooltip/font/size-description` | Escala y tipografía de receta. |
| `tooltip/font/size-label` | Escala y tipografía de receta. |
| `tooltip/font/tracking` | Escala y tipografía de receta. |
| `tooltip/radius/container` | Geometría y separación de receta. |
| `tooltip/size/arrow-depth` | Geometría y separación de receta. |
| `tooltip/size/arrow-length` | Geometría y separación de receta. |
| `tooltip/size/body-max-width` | Geometría y separación de receta. |
| `tooltip/spacing/compact` | Geometría y separación de receta. |
| `tooltip/spacing/container` | Geometría y separación de receta. |
| `tooltip/spacing/content` | Geometría y separación de receta. |
| `tooltip/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **TOOLTIP-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: icon-button, input, inline-notification.

## Uso sin backend

Enfoca o pasa el puntero sobre Panel de actividad. Escape cierra la ayuda; el disparador conserva el foco.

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

export function TooltipExample() {
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const close = () => {
    clearTimeout(timer.current);
    setVisible(false);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!visible) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [visible]);
  return <div className="my-4 space-y-4">
    <span className="relative inline-block" onMouseEnter={() => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setVisible(true), 300);
    }} onMouseLeave={event => {
      if (!event.currentTarget.contains(document.activeElement)) close();
    }}>
      <button type="button" id="demo-tooltip-trigger" className="rounded border px-3 py-2"
        aria-describedby="demo-tooltip" onFocus={() => {
          clearTimeout(timer.current);
          setVisible(true);
        }} onBlur={close}>
        Panel de actividad
      </button>
      <span className="absolute left-0 top-full z-10">
        <Tooltip id="demo-tooltip" placement="bottom" type="rich" title="Movimientos recientes"
          label="Consulta la actividad del periodo" hidden={!visible}/>
      </span>
    </span>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [tooltip.tsx](../../src/components/tooltip.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface TooltipProps {
  id: string;
  label?: string;
  title?: string;
  type?: 'simple' | 'rich';
  placement?: 'top' | 'bottom' | 'left' | 'right';
  arrow?: 'start' | 'center' | 'end';
  hidden?: boolean;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Tooltip: {id, label = 'Tooltip', title = 'Title', type = 'simple',
  placement = 'top', arrow = 'start', hidden = false}: TooltipProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Body, textos y flecha forman una anatomía fija. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [tooltip.contract.v1.0.0.md](../../../../specs/components/tooltip.contract.v1.0.0.md) · SHA-256 `55730a20b256c59cd0287afb0f70d3d23836af988ae6ddc6d8e8a5787c91ca9c`.
- [tooltip.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/tooltip.contextual-usage.amendment.v1.0.0.md) · SHA-256 `1ad1495be93a8ee9cffa92b3b2df63dd3c6375a8c871da89ef6192bcfba3908a`.
- [contextual-use.feedback-and-help.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.feedback-and-help.amendment.v1.0.0.md) · SHA-256 `bade873d453c8fd9e20d15951ee69ac12e2c91d19b5ce7d37da4deaaaac6a7a3`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/tooltip.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
