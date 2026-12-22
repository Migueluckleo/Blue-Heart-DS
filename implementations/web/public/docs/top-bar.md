# Top bar · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `TOP-BAR-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/top-bar.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Presentar destinos relacionados del mismo nivel en una barra horizontal.

Usar para navegación de una sección o conjunto de destinos. Tabs muestra paneles dentro del mismo contexto; Button realiza una acción; no elegir por apariencia horizontal.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| TOP-BAR-001-USE-INTENT-01 | Navegar entre destinos del mismo nivel | Top Bar con Menu Item horizontal | La persona cambia de ubicación de producto y puede identificar la actual. |
| TOP-BAR-001-USE-INTENT-02 | Cambiar panel dentro del contexto actual | Tabs | Se mantiene el contexto y cambia el panel relacionado. |
| TOP-BAR-001-USE-INTENT-03 | Filtrar registros | Chips o controles de filtro | La selección modifica un conjunto, no una ruta global. |
| TOP-BAR-001-USE-INTENT-04 | Guardar, crear o exportar | Button dentro de acciones | Son operaciones, no destinos de navegación. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| TOP-BAR-001-USE-PART-01 | Región nav | Label nombra qué conjunto de destinos presenta. | No dejar dos barras con el mismo nombre genérico. |
| TOP-BAR-001-USE-PART-02 | Items | Lista abierta con IDs y destinos o acciones reales. | No inferir URLs a partir del texto visible. |
| TOP-BAR-001-USE-PART-03 | Menu Item horizontal | type=collapsed según su contrato; el tamaño no lo decide la barra. | No reutilizar vertical expanded dentro de la anatomía horizontal. |
| TOP-BAR-001-USE-PART-04 | Ubicación activa | El host mantiene active y current coherentes. | No heredar active=true en todos los elementos. |
| TOP-BAR-001-USE-PART-05 | Caret opcional | Solo cuando tiene un significado real compatible con Menu Item. | No prometer un menú por mostrar un triángulo. |

### Variantes, tamaños, superficie e iconos

Slot Menu items admite 0..n elementos; cuatro es muestra. Usa Menu Item horizontal/type=collapsed, con sus combinaciones oficiales. No hay orientación móvil o menú de overflow automático en TopBar.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| TOP-BAR-001-USE-CONFIG-01 | 0 elementos | Slot sin destinos porque el contexto no requiere esta región. | No rellenar con accesos ficticios. |
| TOP-BAR-001-USE-CONFIG-02 | 1 elemento | Solo si la navegación de esa región tiene un destino pertinente. | No usar una barra de un elemento como sustituto de un botón principal. |
| TOP-BAR-001-USE-CONFIG-03 | Varios elementos | Destinos relacionados del mismo nivel, orden estable y legible. | No tomar cuatro como máximo oficial. |
| TOP-BAR-001-USE-CONFIG-04 | Item con href | Cambio de destino a URL real; current identifica la página actual. | No usar un href ficticio para ejecutar un guardado. |
| TOP-BAR-001-USE-CONFIG-05 | Item con onActivate | Operación de navegación/expansión real permitida por Menu Item y controlada por el host. | No asociar current a una acción sin página. |
| TOP-BAR-001-USE-CONFIG-06 | showRightIcon | Conservarlo solo donde la anatomía lo admite y existe función reconocible. | No usar caret para decorar. |
| TOP-BAR-001-USE-CONFIG-07 | Ancho insuficiente | Requiere una decisión de layout de producto. | No afirmar que Top Bar crea automáticamente un menú móvil o overflow. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| TOP-BAR-001-USE-COPY-01 | Sección 1 | Inicio / Ventas / Reportes | Los nombres describen ubicaciones distinguibles. |
| TOP-BAR-001-USE-COPY-02 | Guardar como destino | Guardar cambios en un Button | Una operación no se disfraza de navegación. |
| TOP-BAR-001-USE-COPY-03 | Más sin contenido | Ver secciones, solo si abre un patrón real | Un nombre de overflow exige una lista y comportamiento reales. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| TOP-BAR-001-USE-STATE-01 | Destino actual | Un elemento representa la ubicación presente. | Solo ese enlace comunica aria-current cuando procede. |
| TOP-BAR-001-USE-STATE-02 | Hover / pressed | Respuesta temporal de los elementos hijos. | No cambiar la ruta por hover. |
| TOP-BAR-001-USE-STATE-03 | Focus | Recorrido de teclado por enlaces/controles reales. | No confundir anillo con ubicación activa. |
| TOP-BAR-001-USE-STATE-04 | Navegación | El host cambia ruta y contenido. | Actualizar ubicación tras la transición y conservar nombres estables. |
| TOP-BAR-001-USE-STATE-05 | Ruta no disponible | El host resuelve permisos y visibilidad antes de construir la lista. | No fabricar un estado disabled de Menu Item que no existe. |
| TOP-BAR-001-USE-STATE-06 | Reducción de espacio | No es una selección nueva. | Conservar acceso a destinos sin achicar las áreas oficiales. |

#### Comportamiento que ya ofrece la implementación

items aporta orden, ID y acción o href de cada destino. La barra no calcula ruta actual, permisos o selección por URL. El host mantiene active/current de los hijos coherentes con la ubicación.

#### Teclado, foco y acceso

Región nav con label y enlaces o controles según efecto real. Página actual mediante aria-current cuando corresponda. Foco de teclado independiente de la ubicación activa.

### Patrones de producto

<a id="top-bar-001-pattern-01"></a>

#### TOP-BAR-001-PATTERN-01 · Destinos de un módulo

**Cuándo usar.** Inicio, Ventas y Reportes comparten un nivel de navegación.

**Antes de interactuar.** Dar a la región un nombre, IDs estables y href reales; establecer el actual desde la ruta.

**Interacción.** Activar Ventas navega al contenido correspondiente; el host actualiza current/active sin marcar otros elementos.

**Resultado.** El título local orienta la nueva tarea y la barra conserva identidad y orden.

**Error y recuperación.** Una ruta fallida mantiene un contexto de error con recuperación; no activar visualmente un destino que nunca se abrió.

**Teclado y foco.** Tab recorre enlaces; al cambiar página el host orienta el foco al contenido según su patrón de navegación.

**Evita.** Usar tres Chips para simular rutas o mostrar todos activos por un default heredado.

<a id="top-bar-001-pattern-02"></a>

#### TOP-BAR-001-PATTERN-02 · Destinos que ya no caben

**Cuándo usar.** Al aumentar texto o reducir el panel, la barra pierde espacio.

**Antes de interactuar.** Medir el contenido real y definir una solución de navegación autorizada sin asumir overflow nativo.

**Interacción.** Reorganizar el entorno o el acceso a destinos con su patrón real, manteniendo nombres y rutas.

**Resultado.** La persona conserva acceso a todas las secciones pertinentes, no solo a las visibles de muestra.

**Error y recuperación.** Si hay un acceso secundario, su lista debe ser alcanzable y explicar la ubicación actual.

**Teclado y foco.** Conservar orden de lectura y retorno al disparador cuando se use una lista externa.

**Evita.** Reducir fuentes, convertir destinos en iconos ambiguos o ocultar el quinto porque el ejemplo tenía cuatro.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| TOP-BAR-001-USE-LAYOUT-01 | Ancho y cantidad | 0..n elementos no prueba que cualquier cantidad quepa en una fila. | No desbordar el viewport sin una solución definida. |
| TOP-BAR-001-USE-LAYOUT-02 | Orden | Conservar un criterio de navegación estable, no un ranking por último clic. | No mover el destino activo al inicio arbitrariamente. |
| TOP-BAR-001-USE-LAYOUT-03 | Jerarquía | Mantener el mismo nivel entre los destinos de la barra. | No mezclar un ancestro, un filtro y una operación. |
| TOP-BAR-001-USE-LAYOUT-04 | Temas | La barra y los hijos usan roles oficiales del producto. | No cambiar color por cada destino como categorías nuevas. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Destinos, orden, rutas, selección y tratamiento del espacio disponible. Si no cabe, resolver un patrón autorizado sin comprimir los controles.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre de la región de navegación, distinto de las etiquetas de cada destino. |
| `items` | Requerida en su caso: `readonly TopBarItem[]` | Lista con ID y props de Menu Item; conserva orden y destino real. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |
| `id` | Requerida en su caso: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `active` | Opcional: `boolean` | Estado visual de ubicación; mantenerlo coherente con el destino actual. |
| `showRightIcon` | Opcional: `boolean` | Visibilidad del caret donde la anatomía lo admite; solo si su significado es real. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **10 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `menu-item/size/horizontal-width` | Geometría y separación de receta. |
| `menu-item/spacing/content` | Geometría y separación de receta. |
| `menu-item/spacing/leading` | Geometría y separación de receta. |
| `menu-item/spacing/small` | Geometría y separación de receta. |
| `top-bar/color/bg/primary-default` | Roles de contenido/estado/superficie. |
| `top-bar/radius/container` | Geometría y separación de receta. |
| `top-bar/spacing/compact` | Geometría y separación de receta. |
| `top-bar/spacing/content` | Geometría y separación de receta. |
| `top-bar/spacing/none` | Geometría y separación de receta. |
| `top-bar/spacing/small` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **TOP-BAR-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: menu-item, tabs, sidebar.

## Uso sin backend

Usa el área desplazable del anfitrión para consultar las secciones.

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

export function TopBarExample() {
  return <div className="my-4 overflow-x-auto">
    <TopBar label="Secciones de muestra" items={[
      {id:'home',label:'Inicio',href:'#demo-top-bar-target',active:true,current:true,showRightIcon:false},
      {id:'sales',label:'Ventas',href:'#demo-top-bar-target',active:false,showRightIcon:false},
      {id:'reports',label:'Reportes',href:'#demo-top-bar-target',active:false,showRightIcon:false},
    ]}/>
    <span id="demo-top-bar-target" className="sr-only">Destino de muestra</span>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [top-bar.tsx](../../src/components/top-bar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type TopBarItem = MenuItemAction & {
  id: string;
  label: string;
  active?: boolean;
  showRightIcon?: boolean;
};

export interface TopBarProps {
  label: string;
  items: readonly TopBarItem[];
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
TopBar: {label, items, className}: TopBarProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Menu items admite una lista abierta. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [top-bar.contract.v1.0.0.md](../../../../specs/components/top-bar.contract.v1.0.0.md) · SHA-256 `5219c7be83a50e7b035eccc8c317528d2821b3e66df1710895e7f53ac1188470`.
- [top-bar.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/top-bar.contextual-usage.amendment.v1.0.0.md) · SHA-256 `8aa6a39bd9a8ed271a1b2a775fb04a26bc93d8b05b85dae8a696919240b4d9e3`.
- [contextual-use.structure-and-navigation.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md) · SHA-256 `d6ee868dfe1c64c73dffe03260cf65674405c2bfd0e5c356b1903c84ace90773`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/sidebar-chain.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
