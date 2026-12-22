# Breadcrumb item · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `BREADCRUMB-ITEM-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/breadcrumb-item.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Representar un eslabón de la jerarquía, un inicio o el control de niveles omitidos.

Usar dentro de Breadcrumb y de su lista ordenada. Un eslabón actual es texto; un ancestro es enlace; overflow es un botón. No es un Button genérico de navegación global.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| BREADCRUMB-ITEM-001-USE-INTENT-01 | Representar un ancestro | Item text con href | Es un enlace dentro de una jerarquía, no una acción local. |
| BREADCRUMB-ITEM-001-USE-INTENT-02 | Representar Inicio | Item icon con destino real | House reconoce el nivel inicial y conserva nombre accesible. |
| BREADCRUMB-ITEM-001-USE-INTENT-03 | Representar el contenido actual | Item text current | Es la ubicación presente, sin navegación redundante. |
| BREADCRUMB-ITEM-001-USE-INTENT-04 | Recuperar niveles omitidos | Item overflow con onActivate | Es un botón de expansión, no una URL ni una señal decorativa. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| BREADCRUMB-ITEM-001-USE-PART-01 | Texto | Nombre del nivel que se abre o del actual. | No copiar Level 1 de la muestra. |
| BREADCRUMB-ITEM-001-USE-PART-02 | House | Identidad de Inicio; mantiene nombre aun si no hay texto visible. | No convertir cualquier icono en un ancestro arbitrario. |
| BREADCRUMB-ITEM-001-USE-PART-03 | CaretRight | Separador decorativo, ausente tras el actual. | No hacerlo un control para avanzar. |
| BREADCRUMB-ITEM-001-USE-PART-04 | Overflow | Botón con nombre, expanded y controls reales. | No usarlo como menú de operaciones de registro. |
| BREADCRUMB-ITEM-001-USE-PART-05 | Estado disabled | Destino representado como texto no activable. | No dejar un enlace falso que aparenta estar deshabilitado. |

### Variantes, tamaños, superficie e iconos

13 combinaciones fuente y tipos text/icon/overflow. House identifica Inicio; CaretRight es separador decorativo. El actual solo usa texto y no añade separador. Las uniones de API excluyen combinaciones sin sentido.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| BREADCRUMB-ITEM-001-USE-CONFIG-01 | type=text + href | Ancestro navegable de la lista. | No añadir onActivate para una segunda operación. |
| BREADCRUMB-ITEM-001-USE-CONFIG-02 | type=text + current | Actual informativo sin href ni acción. | No cerrar la ruta con un enlace a sí mismo. |
| BREADCRUMB-ITEM-001-USE-CONFIG-03 | type=icon | Inicio con House y destino permitido por la API. | No usar current en una combinación que no lo admite. |
| BREADCRUMB-ITEM-001-USE-CONFIG-04 | type=overflow | Revelar niveles anteriores; expanded/controls reflejan contenido real. | No navegar al activarlo. |
| BREADCRUMB-ITEM-001-USE-CONFIG-05 | disabled | El destino se comunica sin activación nativa. | No depender de impedir onClick dejando href funcional. |
| BREADCRUMB-ITEM-001-USE-CONFIG-06 | current / expanded | Pertenecen a casos distintos de la unión de API. | No combinar ubicación actual con apertura de overflow. |
| BREADCRUMB-ITEM-001-USE-CONFIG-07 | 13 combinaciones fuente | Conservar únicamente casos admitidos de tipo, ubicación e interacción. | No asumir que todos los booleanos forman un producto cartesiano libre. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| BREADCRUMB-ITEM-001-USE-COPY-01 | Texto | Documentos | El nivel se identifica por nombre de contenido. |
| BREADCRUMB-ITEM-001-USE-COPY-02 | Icono sin nombre | Inicio | El nombre accesible conserva el destino. |
| BREADCRUMB-ITEM-001-USE-COPY-03 | Más | Mostrar niveles anteriores | La etiqueta expresa expansión de jerarquía, no acciones. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| BREADCRUMB-ITEM-001-USE-STATE-01 | Enlace disponible | El ancestro tiene destino real. | Permitir comportamiento de enlace nativo. |
| BREADCRUMB-ITEM-001-USE-STATE-02 | Actual | Se marca aria-current=page y se omite separador final. | No crear otro foco por ese texto. |
| BREADCRUMB-ITEM-001-USE-STATE-03 | Hover / pressed | Respuesta temporal de enlace/control. | No cambiar el nivel actual por explorar con puntero. |
| BREADCRUMB-ITEM-001-USE-STATE-04 | Focus | Ubicación de teclado en el enlace o el botón overflow. | No dar foco al separador. |
| BREADCRUMB-ITEM-001-USE-STATE-05 | Overflow abierto | El botón describe una región revelada. | Mantener expanded y controls coherentes. |
| BREADCRUMB-ITEM-001-USE-STATE-06 | Disabled | El destino deja de ser activable y se presenta como texto. | Explicar disponibilidad cuando sea necesario desde el contexto de la ruta. |

#### Comportamiento que ya ofrece la implementación

href pertenece a ancestros y al icono de inicio. onActivate/expanded/controls pertenecen a overflow. disabled representa el destino como texto no activable, no como un enlace falso. Current no lleva acción.

#### Teclado, foco y acceso

Nombre Inicio en el icono y Mostrar niveles anteriores en overflow. aria-current=page solo en el actual. Mantener nombre y estado de expansión, sin sumar foco al separador.

### Patrones de producto

<a id="breadcrumb-item-001-pattern-01"></a>

#### BREADCRUMB-ITEM-001-PATTERN-01 · Construir un eslabón de ruta

**Cuándo usar.** Breadcrumb presenta Documentos antes de la página actual.

**Antes de interactuar.** Elegir type=text con href del ancestro y un nombre comprensible; mantenerlo dentro de la lista ordenada de navegación.

**Interacción.** Activar Documentos navega al nivel superior; el separador solo da lectura visual.

**Resultado.** El host reconstruye la ruta de la nueva página y marca un único actual.

**Error y recuperación.** Un destino no disponible conserva una representación honesta como texto cuando ese sea el caso previsto.

**Teclado y foco.** Enlaces reciben Tab y el actual no; la lectura asistida no repite separadores como acciones.

**Evita.** Dar onClick al current, usar un href vacío o insertar un Item fuera de su jerarquía para que parezca un Button.

<a id="breadcrumb-item-001-pattern-02"></a>

#### BREADCRUMB-ITEM-001-PATTERN-02 · Revelar niveles omitidos

**Cuándo usar.** Una ruta larga necesita un control intermedio de expansión.

**Antes de interactuar.** Elegir type=overflow, nombre Mostrar niveles anteriores y una región real vinculada por controls.

**Interacción.** onActivate solicita la apertura; expanded refleja lo que se muestra, sin ejecutar una navegación.

**Resultado.** La persona elige un ancestro concreto desde los enlaces revelados.

**Error y recuperación.** El host puede cerrar el contenido sin cambiar página; el fallo de un destino se comunica en navegación.

**Teclado y foco.** Escape y retorno al disparador se resuelven en Breadcrumb/anfitrión, sin atribuir al Item una lista que no crea.

**Evita.** Utilizar overflow para Editar/Eliminar o tratar los puntos como texto no interactivo.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| BREADCRUMB-ITEM-001-USE-LAYOUT-01 | Composición | Conservar orden de lista y separador según tipo; actual queda al final. | No construir una hilera de controles sueltos sin región de navegación. |
| BREADCRUMB-ITEM-001-USE-LAYOUT-02 | Nombre largo | La identificación del nivel debe seguir disponible completa. | No guardar la elipsis como label. |
| BREADCRUMB-ITEM-001-USE-LAYOUT-03 | Objetivos | Solo enlaces y overflow son activables en los casos correspondientes. | No ampliar el separador a otro botón. |
| BREADCRUMB-ITEM-001-USE-LAYOUT-04 | Fuente | Las uniones de API limitan combinaciones además de las variantes Figma. | No forzar props incompatibles mediante casts para inventar estados. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Destinos, orden y apertura del conjunto de ancestros omitidos. La etiqueta no calcula una URL.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `type` | Opcional: `'text'` | text para ancestro/actual, icon para Inicio, overflow para revelar niveles. |
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `current` | Requerida en su caso: `true` | Solo texto actual; excluye navegación. |
| `href` | Requerida en su caso: `string` | Destino real del enlace; no inferir la URL a partir de Label. |
| `disabled` | Opcional: `boolean` | Bloquea la activación o entrada nativa donde lo define la API; explicar restricciones necesarias en contexto. |
| `onActivate` | Requerida en su caso: `() => void` | Acción del botón overflow; no es una URL ni se usa en el actual. |
| `expanded` | Opcional: `boolean` | Estado de expansión controlado del contenido vinculado; no confirma una operación. |
| `controls` | Opcional: `string` | ID real de la región o lista controlada; no crea el contenido. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **20 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `breadcrumb/border/focus-width` | Geometría y separación de receta. |
| `breadcrumb/color/icon/disabled` | Roles de contenido/estado/superficie. |
| `breadcrumb/color/icon/link-default` | Roles de contenido/estado/superficie. |
| `breadcrumb/color/icon/link-hover` | Roles de contenido/estado/superficie. |
| `breadcrumb/color/icon/separator-default` | Roles de contenido/estado/superficie. |
| `breadcrumb/color/stroke/focus` | Roles de contenido/estado/superficie. |
| `breadcrumb/color/text/current-default` | Roles de contenido/estado/superficie. |
| `breadcrumb/color/text/disabled` | Roles de contenido/estado/superficie. |
| `breadcrumb/color/text/link-default` | Roles de contenido/estado/superficie. |
| `breadcrumb/color/text/link-hover` | Roles de contenido/estado/superficie. |
| `breadcrumb/font/current-style` | Escala y tipografía de receta. |
| `breadcrumb/font/family` | Escala y tipografía de receta. |
| `breadcrumb/font/letter-spacing` | Escala y tipografía de receta. |
| `breadcrumb/font/line-height` | Escala y tipografía de receta. |
| `breadcrumb/font/link-style` | Escala y tipografía de receta. |
| `breadcrumb/font/size` | Escala y tipografía de receta. |
| `breadcrumb/radius/focus` | Geometría y separación de receta. |
| `breadcrumb/size/icon` | Geometría y separación de receta. |
| `breadcrumb/spacing/item-gap` | Geometría y separación de receta. |
| `breadcrumb/spacing/item-none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **BREADCRUMB-ITEM-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: breadcrumb, section-header.

## Uso sin backend

Abre el overflow de ejemplo y consulta el eslabón actual.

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

export function BreadcrumbItemExample() {
  const [expanded, setExpanded] = useState(false);
  return <nav className="my-4 space-y-2" aria-label="Ruta de muestra">
    <ol className="flex flex-wrap items-center gap-1">
      <BreadcrumbItem type="icon" href="#demo-breadcrumb-home"/>
      <BreadcrumbItem type="overflow" label="Mostrar ancestros de muestra" expanded={expanded}
        onActivate={() => setExpanded(value => !value)}/>
      <BreadcrumbItem label="Comprobantes" current/>
    </ol>
    {expanded && <a href="#demo-breadcrumb-home">Documentos</a>}
    <span className="sr-only" id="demo-breadcrumb-home">Inicio de muestra</span>
  </nav>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [breadcrumb-item.tsx](../../src/components/breadcrumb-item.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type BreadcrumbItemProps =
  | { type?: 'text'; label: string; current: true }
  | { type?: 'text'; label: string; current?: false; href: string; disabled?: boolean }
  | { type: 'icon'; label?: string; href: string; disabled?: boolean }
  | { type: 'overflow'; label: string; onActivate: () => void; expanded?: boolean; controls?: string; disabled?: boolean };
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
BreadcrumbItem: props: BreadcrumbItemProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. El eslabón individual tiene tipos fijos; el contenedor decide la composición. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [breadcrumb-item.contract.v1.0.0.md](../../../../specs/components/breadcrumb-item.contract.v1.0.0.md) · SHA-256 `8256eb263629bebc8ee7017fc9060e375c5677ccb5b5f759814b3e13c62c8006`.
- [breadcrumb-item.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/breadcrumb-item.contextual-usage.amendment.v1.0.0.md) · SHA-256 `0a37ef4781e680473de962168c954455c4096036e9a602eac7aa6679f29ea949`.
- [contextual-use.structure-and-navigation.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md) · SHA-256 `d6ee868dfe1c64c73dffe03260cf65674405c2bfd0e5c356b1903c84ace90773`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/search-breadcrumb-item.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
