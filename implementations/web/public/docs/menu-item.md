# Menu item · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `MENU-ITEM-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/menu-item.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Representar un destino o una rama que se despliega en la navegación.

Usar como hijo de Sidebar o TopBar. Un destino usa enlace; una rama usa botón con expanded. Tabs cambia paneles locales y Chip filtra: no sustituyen esta función.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| MENU-ITEM-001-USE-INTENT-01 | Abrir una página o destino | Menu Item con href | La ubicación tiene URL y puede comunicar current. |
| MENU-ITEM-001-USE-INTENT-02 | Expandir una rama | Menu Item con onActivate, expanded y controls | El host aporta el contenido y conserva apertura real. |
| MENU-ITEM-001-USE-INTENT-03 | Cambiar un panel local | Tabs | La semántica de paneles no se fabrica con active. |
| MENU-ITEM-001-USE-INTENT-04 | Filtrar / ejecutar una operación local | Chip o Button según intención | Ni guardar ni seleccionar un filtro son rutas de navegación. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| MENU-ITEM-001-USE-PART-01 | Label | Nombre del destino o rama. | No abreviar hasta perder la diferencia entre módulos. |
| MENU-ITEM-001-USE-PART-02 | Fill / Light icon | Swaps oficiales de la misma identidad para interacción y ubicación. | No usar dos pictogramas contradictorios. |
| MENU-ITEM-001-USE-PART-03 | Caret | Indica una expansión real donde la anatomía lo permite. | No convertirlo en señal genérica de Continuar. |
| MENU-ITEM-001-USE-PART-04 | Active | Apariencia de ubicación persistente gestionada por el host. | No confundir con hover o Focus. |
| MENU-ITEM-001-USE-PART-05 | Current | Página actual del enlace; comunica aria-current=page. | No aplicarlo a la rama que solo se abre. |
| MENU-ITEM-001-USE-PART-06 | Beta y Tooltip | Beta identifica etapa; Tooltip amplía el destino compacto. | No usar novedades o etapa como selección permanente. |

### Variantes, tamaños, superficie e iconos

22 combinaciones fuente. Vertical admite collapsed/expanded/sub-menu; horizontal usa type=collapsed. active es apariencia de ubicación; current marca la página actual solo en enlaces. Fill/Light y CaretDown oficiales. Beta conserva su componente actual y no inventa un estado del menú.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| MENU-ITEM-001-USE-CONFIG-01 | vertical / collapsed | Destino compacto dentro de Sidebar, conservando nombre accesible. | No ocultar Label para fabricar una familia distinta. |
| MENU-ITEM-001-USE-CONFIG-02 | vertical / expanded | Destino con nombre visible que ayuda a explorar la navegación. | No usar active para todos por el default de API. |
| MENU-ITEM-001-USE-CONFIG-03 | vertical / sub-menu | Destino de una rama con jerarquía y orden definidos. | No ponerlo al mismo nivel si altera la estructura. |
| MENU-ITEM-001-USE-CONFIG-04 | horizontal / collapsed | Composición de Top Bar admitida por la familia. | No inventar horizontal/expanded. |
| MENU-ITEM-001-USE-CONFIG-05 | href | Navegación real; current solo en este caso. | No añadir onActivate como otra decisión simultánea. |
| MENU-ITEM-001-USE-CONFIG-06 | onActivate | Botón que solicita un efecto/expansión definido por el host. | No usar href falso ni asociarle current. |
| MENU-ITEM-001-USE-CONFIG-07 | expanded / controls | Estado y región real de una rama controlada. | No esperar que el componente cree los hijos automáticamente. |
| MENU-ITEM-001-USE-CONFIG-08 | showBeta | Activación según etapa real; fuera del default legado de activo expandido se declara explícitamente. | No hacer que todos los módulos activos sean beta. |
| MENU-ITEM-001-USE-CONFIG-09 | showRightIcon | Solo donde la combinación lo permite y hay significado real. | No interpretar la prop como permiso para un caret en cualquier variante. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| MENU-ITEM-001-USE-COPY-01 | Opción | Comprobantes | Identifica el destino concreto. |
| MENU-ITEM-001-USE-COPY-02 | Ir | Reportes del periodo | Distingue la página de otros accesos. |
| MENU-ITEM-001-USE-COPY-03 | Flecha abajo | Nombre de la rama y expanded real | El pictograma no sustituye la semántica de apertura. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| MENU-ITEM-001-USE-STATE-01 | Activo | Ubicación visual persistente; active inicia true en API. | Declararlo por instancia para evitar un menú con varios actuales aparentes. |
| MENU-ITEM-001-USE-STATE-02 | Current | La ruta actual coincide con este enlace. | Mantener coherencia con active sin mezclar expanded. |
| MENU-ITEM-001-USE-STATE-03 | Expanded | La rama del botón está abierta. | El host actualiza contenido y aria-controls; no equivale a página visitada. |
| MENU-ITEM-001-USE-STATE-04 | Hover / pressed | Exploración y pulsación temporales. | No confirmar navegación o completar una operación por el color. |
| MENU-ITEM-001-USE-STATE-05 | Focus | Ubicación al recorrer con teclado; ayuda compacta complementaria. | No usar como selección persistente; Escape puede cerrar la ayuda. |
| MENU-ITEM-001-USE-STATE-06 | No disponible por permisos | No hay prop disabled propia de Menu Item. | Resolver visibilidad o explicación desde el patrón del producto sin inventar estado DS. |

#### Comportamiento que ya ofrece la implementación

API discriminada: href para navegación o onActivate para un botón; no ambas. Current y expanded no se mezclan. showRightIcon aplica donde la anatomía lo permite. No existe una prop disabled propia de MenuItem. El host resuelve permisos sin fabricar estados no previstos.

#### Teclado, foco y acceso

En colapsado conserva nombre accesible; Tooltip complementario right/center. Focus del teclado no es active. Escape oculta la ayuda. Los hijos de una rama deben conservar enlaces y no roles de menú de aplicación por defecto.

### Patrones de producto

<a id="menu-item-001-pattern-01"></a>

#### MENU-ITEM-001-PATTERN-01 · Destino actual de Sidebar

**Cuándo usar.** La persona consulta comprobantes dentro de una plataforma.

**Antes de interactuar.** Configurar href real, label comprensible y active/current desde la ruta; revisar defaults de todos los hermanos.

**Interacción.** Activar el enlace navega; el host actualiza contenido y ubicación actual.

**Resultado.** Solo la página abierta comunica current y el menú conserva su identidad en ambas presentaciones.

**Error y recuperación.** Si el destino falla, mostrar la recuperación de ruta; no fingir que cambió correctamente por el estado visual.

**Teclado y foco.** Conservar enlace nativo y foco de teclado sin recortar su anillo; Tooltip no crea una segunda parada.

**Evita.** Marcar current en una rama, usar un href vacío para guardar o dejar active=true en todos.

<a id="menu-item-001-pattern-02"></a>

#### MENU-ITEM-001-PATTERN-02 · Rama con destinos hijos

**Cuándo usar.** Reportes despliega varias páginas relacionadas.

**Antes de interactuar.** Usar el caso onActivate con expanded y controls hacia una región existente; definir hijos con sus enlaces reales.

**Interacción.** El host alterna la rama y conserva la relación entre el botón y su contenido.

**Resultado.** Abrir la rama no selecciona automáticamente el primer hijo; navegar a uno conserva su propia ubicación.

**Error y recuperación.** Si cambia el conjunto por permisos, evitar que el foco quede en un nodo retirado.

**Teclado y foco.** Tab recorre controles y enlaces según la estructura; no asignar roles de menú de aplicación por defecto.

**Evita.** Usar caret decorativo sin región, combinar current y expanded o convertir hover en apertura no prevista.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| MENU-ITEM-001-USE-LAYOUT-01 | Orientación | La combinación horizontal solo usa collapsed; vertical conserva sus tres tipos. | No derivar variantes de CSS por semejanza. |
| MENU-ITEM-001-USE-LAYOUT-02 | Nombre largo | Conservar el nombre completo accesible y una ayuda contextual donde procede. | No cambiar el dato de navegación por un truncado visual. |
| MENU-ITEM-001-USE-LAYOUT-03 | Tema | Fill/Light siguen roles del producto, Beta sigue su receta propia. | No usar tema como categoría de permisos. |
| MENU-ITEM-001-USE-LAYOUT-04 | Ancho y foco | Revisar Tooltip right/center en compacto y que el anillo no quede oculto. | No añadir otro botón superpuesto al icono del destino. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Ruta, jerarquía, apertura, controles vinculados, permisos, identidad de iconos y alcance real de Beta.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `orientation` | Opcional: `'vertical'` | vertical o horizontal; la combinación de type depende de este eje. |
| `type` | Opcional: `'collapsed' \| 'expanded' \| 'sub-menu'` | collapsed/expanded/sub-menu en vertical; horizontal solo collapsed. |
| `href` | Requerida en su caso: `string` | Destino real del enlace; no inferir la URL a partir de Label. |
| `current` | Opcional: `boolean` | Solo en el caso enlace; comunica aria-current=page, no expansión. |
| `expanded` | Opcional: `never` | Estado de expansión controlado del contenido vinculado; no confirma una operación. |
| `controls` | Opcional: `never` | ID real de la región o lista controlada; no crea el contenido. |
| `onActivate` | Opcional: `never` | Solicita una acción definida por el host; no es navegación sin un destino o efecto. |
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `active` | Opcional: `boolean` | Ubicación visual persistente; true por defecto en API. Declararlo por instancia según contexto. |
| `showRightIcon` | Opcional: `boolean` | Visibilidad del caret donde la anatomía lo admite; solo si su significado es real. |
| `showBeta` | Opcional: `boolean` | Indicador de etapa del módulo: respeta el default legado de activo expandido y la activación explícita en otros casos. |
| `fillIcon` | Opcional: `Icon` | Icono Phosphor para active/hover; conservar identidad respecto a lightIcon. |
| `lightIcon` | Opcional: `Icon` | Icono Phosphor de estado neutral; no implica una segunda acción. |
| `tooltipLabel` | Opcional: `string` | Ayuda de destino colapsado; no sustituye su nombre accesible. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **42 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `menu-item/border/divider-width` | Geometría y separación de receta. |
| `menu-item/border/focus-width` | Geometría y separación de receta. |
| `menu-item/color/bg/active-default` | Roles de contenido/estado/superficie. |
| `menu-item/color/bg/active-hover` | Roles de contenido/estado/superficie. |
| `menu-item/color/bg/beta-end` | Roles de contenido/estado/superficie. |
| `menu-item/color/bg/beta-start` | Roles de contenido/estado/superficie. |
| `menu-item/color/icon/inverse` | Roles de contenido/estado/superficie. |
| `menu-item/color/icon/primary-default` | Roles de contenido/estado/superficie. |
| `menu-item/color/shape/active-default` | Roles de contenido/estado/superficie. |
| `menu-item/color/shape/active-hover` | Roles de contenido/estado/superficie. |
| `menu-item/color/stroke/active-focus` | Roles de contenido/estado/superficie. |
| `menu-item/color/stroke/active-hover` | Roles de contenido/estado/superficie. |
| `menu-item/color/stroke/primary-default` | Roles de contenido/estado/superficie. |
| `menu-item/color/text/active-default` | Roles de contenido/estado/superficie. |
| `menu-item/color/text/primary-default` | Roles de contenido/estado/superficie. |
| `menu-item/color/text/sub-menu-active-default` | Roles de contenido/estado/superficie. |
| `menu-item/font/family-base` | Escala y tipografía de receta. |
| `menu-item/font/family-beta` | Escala y tipografía de receta. |
| `menu-item/font/line-height-label` | Escala y tipografía de receta. |
| `menu-item/font/size-beta` | Escala y tipografía de receta. |
| `menu-item/font/size-label` | Escala y tipografía de receta. |
| `menu-item/font/style-beta` | Escala y tipografía de receta. |
| `menu-item/font/style-default` | Escala y tipografía de receta. |
| `menu-item/font/style-selected` | Escala y tipografía de receta. |
| `menu-item/font/tracking` | Escala y tipografía de receta. |
| `menu-item/radius/beta` | Geometría y separación de receta. |
| `menu-item/radius/item` | Geometría y separación de receta. |
| `menu-item/size/active-height` | Geometría y separación de receta. |
| `menu-item/size/collapsed-width` | Geometría y separación de receta. |
| `menu-item/size/expanded-width` | Geometría y separación de receta. |
| `menu-item/size/horizontal-height` | Geometría y separación de receta. |
| `menu-item/size/horizontal-width` | Geometría y separación de receta. |
| `menu-item/size/icon` | Geometría y separación de receta. |
| `menu-item/size/row-height` | Geometría y separación de receta. |
| `menu-item/spacing/compact` | Geometría y separación de receta. |
| `menu-item/spacing/content` | Geometría y separación de receta. |
| `menu-item/spacing/leading` | Geometría y separación de receta. |
| `menu-item/spacing/medium` | Geometría y separación de receta. |
| `menu-item/spacing/none` | Geometría y separación de receta. |
| `menu-item/spacing/small` | Geometría y separación de receta. |
| `menu-item/spacing/sub-menu-leading` | Geometría y separación de receta. |
| `tooltip/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **MENU-ITEM-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: sidebar, top-bar, beta, tooltip.

## Uso sin backend

Navega al destino o despliega la rama por teclado. Los ítems verticales expandidos conservan el padding propio de Figma: 24 px al inicio, 16 px al final y 12 px arriba/abajo, con gap de 16 px entre sus partes; aplica igual en default, hover y focus, activos o inactivos. Consumir menu-item/spacing/leading, content y medium sin sustituirlos por Body ni corregir el espacio con padding del Sidebar. Usa Beta Small en filas expandidas y Compacto Sobre color en el riel cuando el destino esté en beta.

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

export function MenuItemExample() {
  const [open, setOpen] = useState(false);
  return <nav aria-label="Menú de muestra" className="my-4 flex flex-wrap items-start gap-6">
    <MenuItem label="Inicio" href="#demo-menu-home" current tooltipLabel="Página de inicio"/>
    <div>
      <MenuItem label="Documentos" type="expanded" expanded={open} controls="demo-menu-children"
        onActivate={() => setOpen(value => !value)}/>
      <div id="demo-menu-children" hidden={!open}>
        <MenuItem label="Comprobantes" type="sub-menu" href="#demo-menu-home" active={false}/>
      </div>
    </div>
    <span id="demo-menu-home" className="sr-only">Destino de muestra</span>
  </nav>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [menu-item.tsx](../../src/components/menu-item.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type MenuItemPresentation =
  | { orientation?: 'vertical'; type?: 'collapsed' | 'expanded' | 'sub-menu' }
  | { orientation: 'horizontal'; type?: 'collapsed' };

export type MenuItemAction =
  | { href: string; current?: boolean; expanded?: never; controls?: never; onActivate?: never }
  | { href?: never; current?: never; expanded?: boolean; controls?: string; onActivate: () => void };

export type MenuItemProps = MenuItemPresentation & MenuItemAction & {
  label: string;
  active?: boolean;
  showRightIcon?: boolean;
  showBeta?: boolean;
  fillIcon?: Icon;
  lightIcon?: Icon;
  tooltipLabel?: string;
};
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
MenuItem: {label, orientation = 'vertical', type = 'collapsed', active = true,
  showRightIcon = true, showBeta, fillIcon = HouseLineIcon, lightIcon = HouseLineIcon,
  tooltipLabel = label, href, current, expanded, controls, onActivate}: MenuItemProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Los hijos y los intercambios de icono forman una anatomía fija. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [menu-item.contract.v1.0.0.md](../../../../specs/components/menu-item.contract.v1.0.0.md) · SHA-256 `99c7968ebc13a059c0482d64c99944fc878da6f518805d41f3528b6080537868`.
- [sidebar.beta.amendment.v1.0.0.md](../../../../specs/components/sidebar.beta.amendment.v1.0.0.md) · SHA-256 `b736bef827fdfcef72fe4b9b06f7090ef2e9f650f4d59211366a4cf310fe28ef`.
- [menu-item.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/menu-item.contextual-usage.amendment.v1.0.0.md) · SHA-256 `f095da08d8bfdd80f67d6a308a2355b3807fa45cd2c26326d36e4510b880d87c`.
- [contextual-use.structure-and-navigation.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md) · SHA-256 `d6ee868dfe1c64c73dffe03260cf65674405c2bfd0e5c356b1903c84ace90773`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/sidebar-chain.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
