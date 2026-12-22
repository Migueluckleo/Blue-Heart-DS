# Sidebar · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `SIDEBAR-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/sidebar.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Mantener navegación lateral persistente con presentaciones colapsada y expandida.

Usar para destinos globales o de módulo dentro de App Shell. Chat Sidebar organiza herramientas de conversación; no reemplazar una por otra por similitud de panel.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| SIDEBAR-001-USE-INTENT-01 | Navegación global persistente | Sidebar | Acompaña la tarea y permite cambiar de destino sin perder orientación. |
| SIDEBAR-001-USE-INTENT-02 | Herramientas o historial de conversación | Chat Sidebar | Tiene vistas, panel y plan propios; no sustituye la navegación global. |
| SIDEBAR-001-USE-INTENT-03 | Secciones del mismo contexto | Tabs o Top Bar según nivel | El lateral global no debe crecer por cada panel local. |
| SIDEBAR-001-USE-INTENT-04 | Controles de la página | Section Header / Body | Filtros y acciones no se convierten en destinos de menú. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| SIDEBAR-001-USE-PART-01 | Control de expansión | Icon Button Secondary Small con CaretRight/CaretLeft vigente. | No recuperar el Ghost de la receta histórica. |
| SIDEBAR-001-USE-PART-02 | Collapsed menu items | Slot de accesos principales en modo compacto. | No depender solo de pictogramas sin nombres. |
| SIDEBAR-001-USE-PART-03 | Expanded menu items | Slot principal expandido, independiente del compacto. | No esperar que editar uno cambie automáticamente el otro. |
| SIDEBAR-001-USE-PART-04 | Lower options | Slots inferiores propios de cada presentación. | No mezclar ayuda global con acciones de una fila. |
| SIDEBAR-001-USE-PART-05 | Ayuda auxiliar | Conserva su composición privada actual. | No promoverla a una familia pública nueva sin contrato. |
| SIDEBAR-001-USE-PART-06 | Región nav | Label da contexto a los destinos. | No confundir colapsado con un menú completamente oculto. |

### Variantes, tamaños, superficie e iconos

Dos presentaciones y cuatro Slots independientes: Collapsed menu items, Collapsed lower options, Expanded menu items y Expanded lower options. La receta vigente usa Icon Button Secondary Small con CaretRight/CaretLeft; sustituye al Ghost histórico. Ayuda conserva su auxiliar privado.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| SIDEBAR-001-USE-CONFIG-01 | collapsed=true | La tarea necesita espacio y los destinos siguen reconocibles por icono/nombre accesible. | No retirar el destino actual ni el mecanismo de expansión. |
| SIDEBAR-001-USE-CONFIG-02 | collapsed=false | Los nombres visibles ayudan a explorar estructura de navegación. | No agregar rutas distintas sin una razón de producto. |
| SIDEBAR-001-USE-CONFIG-03 | Collapsed main / lower | Configurar ambas regiones compactas según alcance. | No duplicar una acción local solo para llenar el pie. |
| SIDEBAR-001-USE-CONFIG-04 | Expanded main / lower | Conservar equivalencia de destinos y ayuda con sus regiones compactas. | No copiar ciegamente nodos con IDs repetidos. |
| SIDEBAR-001-USE-CONFIG-05 | Beta de módulo | Aplicar la enmienda Beta a la función realmente en esa etapa. | No sustituir por Badge warning. |
| SIDEBAR-001-USE-CONFIG-06 | Estado de ruta | Los Menu Item conservan identidad, current/active y semántica según su contrato. | No marcar actual el botón de expandir. |
| SIDEBAR-001-USE-CONFIG-07 | Contenido personalizado | Los cuatro Slots admiten contenido compatible y orden definido. | No tomar cantidades del ejemplo como cardinalidad fija. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| SIDEBAR-001-USE-COPY-01 | Menú | Navegación principal | Label identifica la región y no una acción genérica. |
| SIDEBAR-001-USE-COPY-02 | Flecha | Expandir navegación / Contraer navegación | El nombre explica el efecto, no solo la forma del icono. |
| SIDEBAR-001-USE-COPY-03 | Nuevo de muestra | Nombre del módulo · Beta, si procede | La etapa es real y no una señal decorativa de novedad. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| SIDEBAR-001-USE-STATE-01 | Expandido / colapsado | Presentación controlada por collapsed. | onCollapsedChange solicita el próximo valor; el host lo aplica. |
| SIDEBAR-001-USE-STATE-02 | Activar destino | Menu Item navega o solicita la expansión de una rama real. | Conservar ruta y nivel; no ejecutarlo desde el control de colapso. |
| SIDEBAR-001-USE-STATE-03 | Hover | Explora un destino; el modo compacto puede ofrecer ayuda complementaria. | No cambiar la página por pasar el puntero. |
| SIDEBAR-001-USE-STATE-04 | Focus | Navegación de teclado en el control o destino correspondiente. | Preservar un destino lógico si al colapsar desaparece el nodo enfocado. |
| SIDEBAR-001-USE-STATE-05 | Contenido desbordado | El espacio vertical ya no alcanza para todos los elementos. | El host resuelve scroll y acceso al pie sin tapar opciones. |
| SIDEBAR-001-USE-STATE-06 | Cambio de permisos | Se actualiza el conjunto disponible desde la política del producto. | No inventar disabled sobre Menu Item ni retirar el actual sin destino de recuperación. |

#### Comportamiento que ya ofrece la implementación

collapsed es controlado y onCollapsedChange solicita alternar. El contenido personalizado de ambas presentaciones no se sincroniza por sí mismo. Footer, divisor y opciones dependen del contenido aportado. Ruta, scroll, permisos y altura disponible son del host.

#### Teclado, foco y acceso

Conservar nombres de destinos colapsados y Expandir/Contraer navegación. Alternar mantiene el control enfocado; si cambia el contenido enfocado, el host resuelve un destino estable. No deducir adaptación móvil automática.

### Patrones de producto

<a id="sidebar-001-pattern-01"></a>

#### SIDEBAR-001-PATTERN-01 · Conservar destinos entre presentaciones

**Cuándo usar.** Una plataforma permite contraer el menú para ampliar el área de trabajo.

**Antes de interactuar.** Configurar por separado main y lower de ambas presentaciones, comprobando que representan los mismos destinos e IDs únicos.

**Interacción.** El control Secondary Small solicita cambiar collapsed; el host actualiza presentación conservando ruta actual.

**Resultado.** Los nombres se muestran al expandir y siguen accesibles al colapsar; ayuda/Beta mantienen su significado.

**Error y recuperación.** Si cambia el contenido por permisos, conservar una ruta válida y explicar el acceso que deja de estar disponible.

**Teclado y foco.** Al alternar, mantener el foco en el control de expansión o en el equivalente lógico del destino.

**Evita.** Suponer sincronización automática de Slots o abrir otra ruta por contraer el menú.

<a id="sidebar-001-pattern-02"></a>

#### SIDEBAR-001-PATTERN-02 · Lista larga y tarea local

**Cuándo usar.** Hay muchos destinos y la sección contiene filtros y formulario.

**Antes de interactuar.** Distinguir navegación global de controles locales; definir alto útil y scroll para llegar a todos los destinos y opciones inferiores.

**Interacción.** La persona navega con teclado o puntero sin que el lateral cubra el formulario. El Body mantiene su propio flujo.

**Resultado.** El shell conserva separación y el destino activo puede reconocerse incluso al volver a la sección.

**Error y recuperación.** Una navegación que perdería captura sigue la política real de cambios pendientes del producto.

**Teclado y foco.** No atrapar Tab dentro del Sidebar; los controles locales siguen después en orden lógico.

**Evita.** Añadir filtros del formulario al pie del menú o esconder Ayuda debajo de un alto fijo sin scroll.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| SIDEBAR-001-USE-LAYOUT-01 | Ancho | Lo gobierna la presentación oficial, no un escalado de todo el componente. | No comprimir iconos o nombres para ganar espacio. |
| SIDEBAR-001-USE-LAYOUT-02 | Cuatro Slots | Conservar independencia técnica y equivalencia semántica donde procede. | No prometer vínculos entre instancias que el componente no implementa. |
| SIDEBAR-001-USE-LAYOUT-03 | Altura y scroll | El host controla el espacio disponible y la llegada al final. | No recortar controles inferiores o anillos de foco. |
| SIDEBAR-001-USE-LAYOUT-04 | Tema y Beta | La marca de producto y la receta Beta resuelven colores propios. | No usar morado o azul como nivel de permiso. |
| SIDEBAR-001-USE-LAYOUT-05 | Persistencia | Colapsar no borra borradores ni cambia selección de datos. | No desmontar innecesariamente la tarea de Body. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Navegación, ubicación activa, equivalencia de destinos entre presentaciones, permisos y acceso al contenido largo.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `collapsed` | Requerida en su caso: `boolean` | Presentación controlada, no sinónimo de ruta o permiso. |
| `onCollapsedChange` | Requerida en su caso: `(collapsed: boolean) => void` | Solicita el próximo booleano; el host lo aplica y conserva foco/contexto. |
| `collapsedMenuItems` | Opcional: `ReactNode` | Slot principal de la presentación colapsada, independiente del expandido. |
| `collapsedLowerOptions` | Opcional: `ReactNode` | Opciones inferiores del modo colapsado; conservar significado y ayuda. |
| `expandedMenuItems` | Opcional: `ReactNode` | Slot principal expandido, sin sincronización automática con el colapsado. |
| `expandedLowerOptions` | Opcional: `ReactNode` | Opciones inferiores del modo expandido; no son copias vinculadas de los otros Slots. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **23 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `icon-button/color/icon/ghost-default` | Roles de contenido/estado/superficie. |
| `icon-button/radius/control` | Geometría y separación de receta. |
| `icon-button/size/control-small` | Geometría y separación de receta. |
| `icon-button/spacing/none` | Geometría y separación de receta. |
| `menu-item/size/active-height` | Geometría y separación de receta. |
| `menu-item/size/expanded-width` | Geometría y separación de receta. |
| `menu-item/size/row-height` | Geometría y separación de receta. |
| `menu-item/spacing/content` | Geometría y separación de receta. |
| `menu-item/spacing/leading` | Geometría y separación de receta. |
| `menu-item/spacing/medium` | Geometría y separación de receta. |
| `menu-item/spacing/none` | Geometría y separación de receta. |
| `sidebar/border/divider-width` | Geometría y separación de receta. |
| `sidebar/color/bg/collapsed` | Roles de contenido/estado/superficie. |
| `sidebar/color/bg/expanded` | Roles de contenido/estado/superficie. |
| `sidebar/color/stroke/divider-collapsed` | Roles de contenido/estado/superficie. |
| `sidebar/color/stroke/divider-expanded` | Roles de contenido/estado/superficie. |
| `sidebar/radius/container` | Geometría y separación de receta. |
| `sidebar/size/collapsed-width` | Geometría y separación de receta. |
| `sidebar/size/expanded-width` | Geometría y separación de receta. |
| `sidebar/spacing/content` | Geometría y separación de receta. |
| `sidebar/spacing/leading` | Geometría y separación de receta. |
| `sidebar/spacing/none` | Geometría y separación de receta. |
| `sidebar/spacing/small` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **SIDEBAR-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: app-shell, menu-item, beta, chat-sidebar.

## Uso sin backend

El control de expansión y contracción usa Icon Button Secondary small en Figma y en el ejemplo web. Conserva el foco y actualiza su nombre accesible al alternar. Usa Beta Small en filas expandidas y Compacto Sobre color en el riel cuando el destino esté en beta.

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

export function SidebarExample() {
  const [collapsed, setCollapsed] = useState(true);
  return <div className="my-4">
    <Sidebar label="Navegación lateral de muestra" collapsed={collapsed} onCollapsedChange={setCollapsed} className="h-72"
      collapsedMenuItems={<MenuItem label="Inicio" href="#demo-sidebar-target" current showBeta/>}
      collapsedLowerOptions={<MenuItem label="Ayuda" href="#demo-sidebar-target" active={false}
        fillIcon={QuestionIcon} lightIcon={QuestionIcon}/>}
      expandedMenuItems={<>
        <MenuItem label="Inicio" type="expanded" href="#demo-sidebar-target" current showBeta showRightIcon={false}/>
        <MenuItem label="Comprobantes" type="expanded" href="#demo-sidebar-target" active={false} showRightIcon={false}/>
      </>}
      expandedLowerOptions={<MenuItem label="Ayuda" type="expanded" href="#demo-sidebar-target" active={false}
        fillIcon={QuestionIcon} lightIcon={QuestionIcon} showRightIcon={false}/>}/>
    <span id="demo-sidebar-target" className="sr-only">Destino de muestra</span>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [sidebar.tsx](../../src/components/sidebar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface SidebarProps {
  label: string;
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  collapsedMenuItems?: ReactNode;
  collapsedLowerOptions?: ReactNode;
  expandedMenuItems?: ReactNode;
  expandedLowerOptions?: ReactNode;
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Sidebar: {label, collapsed, onCollapsedChange, collapsedMenuItems, collapsedLowerOptions,
  expandedMenuItems, expandedLowerOptions, className}: SidebarProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Cuatro Slots independientes permiten editar ambas presentaciones. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [sidebar.contract.v1.0.0.md](../../../../specs/components/sidebar.contract.v1.0.0.md) · SHA-256 `0cfcf88001c7bbba68ad8011197bc3ff049e8dad5ab320dbfa5e149a68cf57f0`.
- [sidebar.secondary-control.amendment.v1.0.1.md](../../../../specs/components/sidebar.secondary-control.amendment.v1.0.1.md) · SHA-256 `e13a9061edbf11a6c1c20e6f0b756c7572e9d2ff2aff7b15c5d36a16b40862c7`.
- [sidebar.beta.amendment.v1.0.0.md](../../../../specs/components/sidebar.beta.amendment.v1.0.0.md) · SHA-256 `b736bef827fdfcef72fe4b9b06f7090ef2e9f650f4d59211366a4cf310fe28ef`.
- [sidebar.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/sidebar.contextual-usage.amendment.v1.0.0.md) · SHA-256 `0707af858d3642c8ee9e0148c372d7e23e5ec8049cd4e90cbf1b143799da2ad0`.
- [contextual-use.structure-and-navigation.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md) · SHA-256 `d6ee868dfe1c64c73dffe03260cf65674405c2bfd0e5c356b1903c84ace90773`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/sidebar-secondary-control.v1.0.1.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
