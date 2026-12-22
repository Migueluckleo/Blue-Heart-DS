# Breadcrumb · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `BREADCRUMB-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/breadcrumb.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Expresar la ubicación actual en una jerarquía y ofrecer regreso a ancestros.

Usar en navegación jerárquica de contenido. No representa historial del navegador, etapas completadas ni pestañas. Back lleva al padre inmediato de la jerarquía.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| BREADCRUMB-001-USE-INTENT-01 | Orientar una jerarquía de contenido | Breadcrumb | Identifica ancestros y ubicación actual, con acceso a niveles superiores. |
| BREADCRUMB-001-USE-INTENT-02 | Regresar al padre inmediato | Back del Breadcrumb o compact | El padre es una relación estable del contenido. |
| BREADCRUMB-001-USE-INTENT-03 | Volver a lo visitado antes | Historial del navegador / navegación del host | No es necesariamente el padre del objeto actual. |
| BREADCRUMB-001-USE-INTENT-04 | Mostrar pasos o paneles | Stepper / Tabs | Ni etapas ni filtros representan ancestros de una página. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| BREADCRUMB-001-USE-PART-01 | Inicio / primer nivel | Destino superior real de la jerarquía. | No agregar Inicio si no existe un destino definido. |
| BREADCRUMB-001-USE-PART-02 | Ancestros | Enlaces ordenados del nivel superior hacia el padre. | No reordenar por frecuencia de uso. |
| BREADCRUMB-001-USE-PART-03 | Actual | Texto final que identifica el contenido presente. | No hacerlo enlace a sí mismo ni una acción de edición. |
| BREADCRUMB-001-USE-PART-04 | Separadores | CaretRight decorativo entre niveles. | No añadirles foco ni nombre repetitivo. |
| BREADCRUMB-001-USE-PART-05 | Overflow | Control para recuperar ancestros omitidos. | No ocultar niveles sin una vía de acceso. |
| BREADCRUMB-001-USE-PART-06 | Back | Retorno al último ancestro, no a window.history.back. | No perder relación jerárquica al llegar desde un enlace externo. |

### Variantes, tamaños, superficie e iconos

Cinco presentaciones fuente: levels 2/3/4/5/collapsed. React recibe ancestros reales y current. En rutas largas conserva primer nivel, último ancestro y actual; overflow revela los omitidos. compact muestra el padre como enlace de retorno.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| BREADCRUMB-001-USE-CONFIG-01 | levels 2 / 3 / 4 / 5 | Representar la cantidad real de niveles que ofrece la fuente. | No inventar niveles para alcanzar una cantidad de muestra. |
| BREADCRUMB-001-USE-CONFIG-02 | collapsed automático | En web, ancestors.length>=5 activa la reducción por defecto. | No aplicar el umbral al número total sin distinguir ancestros y actual. |
| BREADCRUMB-001-USE-CONFIG-03 | collapsed explícito | El host decide reducir una ruta larga conservando acceso a omitidos. | No retirar actual ni el padre más próximo. |
| BREADCRUMB-001-USE-CONFIG-04 | compact=true | Mostrar solo el padre como retorno cuando el contexto lo requiere. | No presentarlo como historial de sesiones. |
| BREADCRUMB-001-USE-CONFIG-05 | showBack=true | Retorno explícito al padre jerárquico. | No usarlo para cancelar un formulario sin definir pérdida de trabajo. |
| BREADCRUMB-001-USE-CONFIG-06 | Ruta reducida | Conservar primer nivel, último ancestro y actual; overflow recupera los intermedios. | No convertir puntos suspensivos en texto sin control. |
| BREADCRUMB-001-USE-CONFIG-07 | Actual extenso | Nombre completo de la página o registro. | No almacenar como título la versión truncada por el layout. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| BREADCRUMB-001-USE-COPY-01 | Atrás | Volver a Pólizas | Aclara el padre real cuando el contexto lo necesita. |
| BREADCRUMB-001-USE-COPY-02 | Detalle | Póliza P-0458 | Identifica el objeto presente sin confundirlo con una etapa. |
| BREADCRUMB-001-USE-COPY-03 | ... sin nombre | Mostrar niveles anteriores | El control de overflow expresa qué revela. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| BREADCRUMB-001-USE-STATE-01 | Ruta normal | Todos los ancestros relevantes son visibles y el actual es texto. | Conservar una sola marca aria-current=page. |
| BREADCRUMB-001-USE-STATE-02 | Overflow cerrado | Los niveles omitidos no compiten con la lectura principal. | El botón tiene nombre explícito y expanded coherente. |
| BREADCRUMB-001-USE-STATE-03 | Overflow abierto | El host/componente revela los enlaces omitidos según implementación. | Acceso por teclado y nombres de destinos reales. |
| BREADCRUMB-001-USE-STATE-04 | Escape | Cierra el overflow y devuelve el foco a su disparador. | No navegar hacia atrás ni borrar la ruta. |
| BREADCRUMB-001-USE-STATE-05 | Navegar a ancestro | El host cambia de contenido y actualiza la jerarquía. | El objeto actual deja de ser current tras la navegación. |
| BREADCRUMB-001-USE-STATE-06 | Entrada externa | La página se abre sin historial previo de navegación dentro del producto. | Back conserva el padre definido, no un destino desconocido del navegador. |

#### Comportamiento que ya ofrece la implementación

Por defecto collapsed cuando ancestors.length>=5; el host puede indicarlo. El padre es el último ancestro, nunca un window.history.back implícito. Escape cierra el overflow y devuelve foco a su botón. Current es texto sin navegación.

#### Teclado, foco y acceso

Región de navegación con nombre y lista ordenada. Un único aria-current=page al final. Enlaces reales, separadores decorativos y nombre explícito para revelar niveles anteriores.

### Patrones de producto

<a id="breadcrumb-001-pattern-01"></a>

#### BREADCRUMB-001-PATTERN-01 · Detalle de una póliza

**Cuándo usar.** Jerarquía Contabilidad, Pólizas y una póliza concreta.

**Antes de interactuar.** Aportar ancestros con label/href reales y current con el identificador comprensible del objeto.

**Interacción.** La persona puede abrir Pólizas o el nivel superior; el actual no tiene una acción implícita.

**Resultado.** El nuevo contenido actualiza ruta y título local, conservando identidad de producto en Header.

**Error y recuperación.** Si hay cambios pendientes en el detalle, el host aplica el flujo de salida antes de perderlos.

**Teclado y foco.** Los separadores no reciben Tab; al navegar, el foco se orienta al nuevo contexto.

**Evita.** Construir la ruta con páginas visitadas recientemente o hacer editable la póliza al pulsar el texto actual.

<a id="breadcrumb-001-pattern-02"></a>

#### BREADCRUMB-001-PATTERN-02 · Ruta larga y retorno compacto

**Cuándo usar.** El contenido tiene varios niveles y el panel es estrecho.

**Antes de interactuar.** Elegir reducción con un umbral coherente o compact según el contexto; nunca descartar ancestros sin acceso.

**Interacción.** El overflow revela los niveles omitidos; compact enlaza al padre inmediato definido en ancestors.

**Resultado.** Se conserva lectura de ubicación y posibilidad de retornar aunque la persona llegó desde otra aplicación.

**Error y recuperación.** Una URL de ancestro no disponible se gestiona como fallo de navegación, no se reemplaza por history.back.

**Teclado y foco.** Escape cierra el overflow y restaura el foco al botón; activar un enlace navega de verdad.

**Evita.** Llamar Atrás al historial del navegador o interpretar compact como un paso anterior de Stepper.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| BREADCRUMB-001-USE-LAYOUT-01 | Ancho | Elegir una presentación admitida que conserve ubicación y acceso a ancestros. | No reducir fuente hasta hacer ilegible la jerarquía. |
| BREADCRUMB-001-USE-LAYOUT-02 | Título y ruta | Complementan niveles distintos: el título orienta la tarea y la ruta sus padres. | No sustituir todo Section Header por una lista de enlaces. |
| BREADCRUMB-001-USE-LAYOUT-03 | Actual largo | Preservar nombre completo accesible y una solución de layout del host. | No convertir truncado visual en dato fuente. |
| BREADCRUMB-001-USE-LAYOUT-04 | Temas | Usar roles oficiales de enlaces, actual y separadores. | No colorear todos los niveles como actuales. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Jerarquía, URLs, padre, título actual y ancho disponible. No derivar rutas desde Label o ejemplos Figma.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `href` | Requerida en su caso: `string` | Destino real del enlace; no inferir la URL a partir de Label. |
| `type` | Opcional: `'text' \| 'icon'` | Variante oficial por intención y configuración descritas arriba; no inventar combinaciones por similitud. |
| `ancestors` | Requerida en su caso: `readonly [BreadcrumbAncestor, ...BreadcrumbAncestor[]]` | Lista no vacía con label y href reales, desde nivel más alto hasta el padre. |
| `current` | Requerida en su caso: `string` | Nombre de la página actual; queda al final como texto, no enlace. |
| `showBack` | Opcional: `boolean` | Visibilidad del acceso al padre, no una llamada al historial del navegador. |
| `collapsed` | Opcional: `boolean` | Colapsa niveles intermedios cuando corresponde; default desde cinco ancestros. |
| `compact` | Opcional: `boolean` | Solo enlace al padre inmediato, con icono Back según showBack. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **7 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `breadcrumb/color/icon/back-default` | Roles de contenido/estado/superficie. |
| `breadcrumb/size/back` | Geometría y separación de receta. |
| `breadcrumb/spacing/back-gap` | Geometría y separación de receta. |
| `breadcrumb/spacing/container-gap` | Geometría y separación de receta. |
| `breadcrumb/spacing/container-none` | Geometría y separación de receta. |
| `breadcrumb/spacing/item-gap` | Geometría y separación de receta. |
| `breadcrumb/spacing/item-none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **BREADCRUMB-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: breadcrumb-item, section-header, stepper.

## Uso sin backend

Abre los niveles anteriores en una ruta de muestra y compara el acceso de retorno compacto.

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

export function BreadcrumbExample() {
  const ancestors = [
    {label:'Inicio', href:'#demo-breadcrumb-root', type:'icon'},
    {label:'Contabilidad', href:'#demo-breadcrumb-accounting'},
    {label:'Pólizas', href:'#demo-breadcrumb-parent'},
  ] as const;
  return <div className="my-4 space-y-4">
    <Breadcrumb label="Ruta jerárquica de muestra" ancestors={ancestors} current="Póliza P-0458" collapsed/>
    <Breadcrumb label="Retorno de muestra" ancestors={ancestors} current="Póliza P-0458" compact/>
    <div className="sr-only">
      <span id="demo-breadcrumb-root">Inicio</span>
      <span id="demo-breadcrumb-accounting">Contabilidad</span>
      <span id="demo-breadcrumb-parent">Pólizas</span>
    </div>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [breadcrumb.tsx](../../src/components/breadcrumb.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface BreadcrumbAncestor {
  label: string;
  href: string;
  type?: 'text' | 'icon';
}

export interface BreadcrumbProps {
  label?: string;
  ancestors: readonly [BreadcrumbAncestor, ...BreadcrumbAncestor[]];
  current: string;
  showBack?: boolean;
  collapsed?: boolean;
  compact?: boolean;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Breadcrumb: {label = 'Ruta de navegación', ancestors, current, showBack = true,
  collapsed = ancestors.length >= 5, compact = false}: BreadcrumbProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. La matriz nativa define cantidades por variante y expone instancias oficiales. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [breadcrumb.contract.v1.0.0.md](../../../../specs/components/breadcrumb.contract.v1.0.0.md) · SHA-256 `9ebe8c835f06524e6d08da68d49515e613e06c6ec74b41037778118a5eb1ef50`.
- [breadcrumb.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/breadcrumb.contextual-usage.amendment.v1.0.0.md) · SHA-256 `dbc526b2b82fa1c9157fbbf4fd30184f22ec1dbd7b30b223afc9c9ce6a991a0e`.
- [contextual-use.structure-and-navigation.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md) · SHA-256 `d6ee868dfe1c64c73dffe03260cf65674405c2bfd0e5c356b1903c84ace90773`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/search-breadcrumb-item.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
