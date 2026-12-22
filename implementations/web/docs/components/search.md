# Search · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `SEARCH-001` · API local 0.1.0 · categoría búsqueda.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/search.contextual-usage.amendment.v1.0.1.md#guía-semántica-normativa).

Localizar elementos en un conjunto identificable, sin capturar un dato de negocio.

Usar para filtrar una colección o ejecutar una consulta. Input captura un dato; Dropdown permite elegir una opción; Search no confirma por sí mismo una selección.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| SEARCH-001-USE-INTENT-01 | Localizar registros existentes | Search | La consulta reduce o recupera un conjunto; no se guarda como dato fiscal. |
| SEARCH-001-USE-INTENT-02 | Capturar el RFC de la empresa | Input | El valor pasa a formar parte de la entidad, aunque tenga el mismo aspecto de caja. |
| SEARCH-001-USE-INTENT-03 | Elegir una empresa concreta | Dropdown | Hace falta una selección identificable, no solo un texto que coincide. |
| SEARCH-001-USE-INTENT-04 | Cambiar entre Emitidos y Recibidos | Tabs | El usuario cambia de panel; la búsqueda puede actuar dentro del panel activo. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| SEARCH-001-USE-PART-01 | Label | Nombra el universo: Buscar comprobantes. | No dejar Search como nombre de todas las búsquedas. |
| SEARCH-001-USE-PART-02 | MagnifyingGlass izquierdo | Identifica la intención de localizar; Light 20 px. | No intercambiar por Plus o un icono de filtro. |
| SEARCH-001-USE-PART-03 | Campo y Placeholder | El texto escrito es consulta; el placeholder anticipa criterios admitidos. | No prometer buscar RFC si el servicio solo busca folio. |
| SEARCH-001-USE-PART-04 | X derecha | Limpia únicamente esta consulta y devuelve el foco al campo. | No borrar Chips ni otros filtros de la pantalla. |

### Variantes, tamaños, superficie e iconos

Tres tamaños: small, medium y large. El tamaño predeterminado en Figma y React es medium, para búsqueda general; small en contexto local de menor jerarquía; respetar recetas que fijen otro. Label puede ocultarse visualmente, conservando nombre accesible. Value y Placeholder son independientes. En Figma, 15 variantes: tres tamaños con default/hover/focus/filled/disabled; no hay error/loading ni filled-focus nuevo. Alturas large/medium/small 48/40/32 px. MagnifyingGlass izquierdo y X de limpieza derecho son Light de 20 px; no son swaps públicos ni se sustituyen por Icon Button.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| SEARCH-001-USE-CONFIG-01 | small · 32 px | Búsqueda local dentro de una colección secundaria densa. | No reducir para disimular un contenedor estrecho. |
| SEARCH-001-USE-CONFIG-02 | medium · 40 px | **Tamaño predeterminado.** Búsqueda habitual de escritorio. | No cambiarlo sin una receta o contexto que lo pida. |
| SEARCH-001-USE-CONFIG-03 | large · 48 px | Receta del anfitrión o búsqueda focalizada con espacio suficiente. | No usar tamaño para comunicar un resultado urgente. |
| SEARCH-001-USE-CONFIG-04 | showLabel=true | Varias búsquedas próximas o alcance difícil de deducir. | No duplicar una etiqueta confusa como Buscar/Buscar. |
| SEARCH-001-USE-CONFIG-05 | showLabel=false | El contexto identifica visualmente el conjunto y label conserva nombre accesible. | No eliminar el nombre del input. |
| SEARCH-001-USE-CONFIG-06 | embedded=true | Búsqueda dentro de otro formulario: conservar alcance y evitar form anidado. | No convertir Enter en el guardado involuntario del formulario. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| SEARCH-001-USE-COPY-01 | Buscar | Buscar comprobantes | Nombra el universo, especialmente si hay otra búsqueda en el lateral. |
| SEARCH-001-USE-COPY-02 | Escribe aquí | Nombre, RFC o folio | Explica criterios reales; no sustituye label. |
| SEARCH-001-USE-COPY-03 | No hay nada | No encontramos comprobantes para REP-024 | Conserva la consulta y ofrece modificarla; no afirma que la empresa no tenga registros. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| SEARCH-001-USE-STATE-01 | default vacío | No hay consulta; placeholder es una pista. | Conservar el conjunto inicial que defina el producto. |
| SEARCH-001-USE-STATE-02 | hover | El puntero explora el campo. | No ejecutar una búsqueda por este evento. |
| SEARCH-001-USE-STATE-03 | focus | Edición por clic o teclado; no es selección de un resultado. | Mantener cursor y consulta durante actualizaciones. |
| SEARCH-001-USE-STATE-04 | filled | Existe una consulta y aparece la limpieza correspondiente. | Distinguir el texto escrito de filtros aplicados fuera del campo. |
| SEARCH-001-USE-STATE-05 | disabled | El campo no recibe edición ni limpieza. | Explicar en el contexto por qué aún no puede buscarse. |
| SEARCH-001-USE-STATE-06 | Carga / vacío / error de resultados | Son estados de la colección, fuera de la matriz de Search. | Mostrar respuesta junto al listado; no inventar state=loading/error en Search. |

#### Comportamiento que ya ofrece la implementación

El anfitrión mantiene value. Enter solicita onSearch; limpiar emite cadena vacía y devuelve el foco al input. Embedded evita un form anidado: Enter respeta IME y eventos prevenidos. Disabled bloquea entrada y limpieza. No inventar consulta automática, debounce o resultados nativos.

#### Teclado, foco y acceso

El foco de edición puede llegar por teclado o clic; no trasladar la regla Focus de Button a todo input editable. Mantener nombre aun sin Label y anunciar resultados desde la región que los presenta. Conservar acentos y Ñ. El borde default conserva una limitación de contraste de fuente; no afirmar AA global. En táctil, el host resuelve el área de interacción sin alterar silenciosamente la geometría del control.

### Patrones de producto

<a id="search-001-pattern-01"></a>

#### SEARCH-001-PATTERN-01 · Consulta explícita de comprobantes

**Cuándo usar.** Listado de comprobantes con filtros de periodo ya aplicados.

**Antes de interactuar.** Definir si Enter consulta al servidor, qué filtros conserva y cómo se anuncian resultados; usar medium en escritorio normal.

**Interacción.** Escribir REP-024 y ejecutar onSearch con el valor actual. Mantener el texto mientras la región de resultados carga.

**Resultado.** El host actualiza filas y un texto como 3 coincidencias; el foco permanece en Search, sin saltar a la primera fila.

**Error y recuperación.** Si falla la consulta, conservar REP-024 y los filtros y ofrecer reintento desde la región de resultados.

**Teclado y foco.** Tab avanza al siguiente control; al limpiar, la X devuelve foco al input, no a la tabla.

**Evita.** Limpiar el periodo junto con la query o anunciar cero coincidencias cuando falló la petición.

<a id="search-001-pattern-02"></a>

#### SEARCH-001-PATTERN-02 · Búsqueda local dentro de edición

**Cuándo usar.** Un formulario permite localizar un documento relacionado sin abandonar el borrador.

**Antes de interactuar.** Usar embedded y nombrar el conjunto; separar la consulta de la entidad que finalmente se selecciona.

**Interacción.** El host procesa Enter y presenta candidatos con su patrón semántico real. Elegir uno requiere un gesto de confirmación propio.

**Resultado.** Guardar el ID elegido en el formulario y conservar el borrador; el texto de Search no es por sí solo la selección.

**Error y recuperación.** Una consulta sin coincidencias deja el formulario editable y permite corregir el criterio.

**Teclado y foco.** No capturar Enter durante composición IME; conservar un orden lógico hacia los candidatos.

**Evita.** Anidar formularios o tomar el primer resultado por el mero foco.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| SEARCH-001-USE-LAYOUT-01 | Ancho habitual | Reservar espacio para los criterios esperados y la X; el contenedor decide el ancho. | No truncar la consulta introducida como política de almacenamiento. |
| SEARCH-001-USE-LAYOUT-02 | Filtros próximos | Search comparte ámbito con filtros, pero cada uno conserva su valor y su limpieza. | No hacer que una X tenga efectos ocultos sobre otros controles. |
| SEARCH-001-USE-LAYOUT-03 | Actualización asíncrona | El listado anuncia el resultado; Search conserva cursor y valor. | No remontar el input en cada respuesta y perder la edición. |
| SEARCH-001-USE-LAYOUT-04 | Poco ancho | Reorganizar controles del grupo y mantener el tamaño elegido por receta. | No cambiar a small solo para hacer caber todo en la misma fila. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Alcance, ejecución inmediata o explícita, resultados, ausencia de coincidencias, error, carga, filtros vigentes y permisos.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Opcional: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `showLabel` | Opcional: `boolean` | Visibilidad del texto de etiqueta; mantener el nombre accesible. |
| `placeholder` | Opcional: `string` | Pista transitoria de formato o ejemplo; no reemplaza una etiqueta persistente. |
| `value` | Requerida en su caso: `string` | Valor real gestionado por el anfitrión; conservarlo al cambiar presentación o volver de un error. |
| `size` | Opcional: `SearchSize` | Elegir uno de los tamaños oficiales por espacio y jerarquía del anfitrión; respetar recetas específicas. |
| `disabled` | Opcional: `boolean` | Bloquea la activación o entrada nativa donde lo define la API; explicar restricciones necesarias en contexto. |
| `embedded` | Opcional: `boolean` | Usar dentro de otro formulario para evitar form anidado; conserva role=search. |
| `inputProps` | Opcional: `Omit<InputHTMLAttributes<HTMLInputElement>, 'id' \| 'type' \| 'className' \| 'value' \| 'onChange' \| 'disabled' \| 'placeholder' \| 'aria-label'>` | Atributos nativos compatibles para la integración, como combobox/ARIA/teclado; no sustituyen los props propietarios. |
| `onValueChange` | Opcional: `(value: string) => void` | Comunica la nueva entrada; el host actualiza valor, validación y persistencia. |
| `onSearch` | Opcional: `(value: string) => void` | Solicita ejecutar la consulta con el texto actual; no aporta motor de búsqueda. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **30 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `search/border/emphasis` | Geometría y separación de receta. |
| `search/border/regular` | Geometría y separación de receta. |
| `search/color/bg/default` | Roles de contenido/estado/superficie. |
| `search/color/bg/disabled` | Roles de contenido/estado/superficie. |
| `search/color/icon/disabled` | Roles de contenido/estado/superficie. |
| `search/color/icon/primary-filled` | Roles de contenido/estado/superficie. |
| `search/color/icon/secondary-default` | Roles de contenido/estado/superficie. |
| `search/color/stroke/default` | Roles de contenido/estado/superficie. |
| `search/color/stroke/filled` | Roles de contenido/estado/superficie. |
| `search/color/stroke/focus` | Roles de contenido/estado/superficie. |
| `search/color/stroke/primary-hover` | Roles de contenido/estado/superficie. |
| `search/color/text/disabled` | Roles de contenido/estado/superficie. |
| `search/color/text/primary-default` | Roles de contenido/estado/superficie. |
| `search/color/text/secondary-default` | Roles de contenido/estado/superficie. |
| `search/font/bold` | Escala y tipografía de receta. |
| `search/font/family` | Escala y tipografía de receta. |
| `search/font/line-height-label` | Escala y tipografía de receta. |
| `search/font/regular` | Escala y tipografía de receta. |
| `search/font/size` | Escala y tipografía de receta. |
| `search/font/tracking-label` | Escala y tipografía de receta. |
| `search/font/tracking-value` | Escala y tipografía de receta. |
| `search/radius/container` | Geometría y separación de receta. |
| `search/radius/focus` | Geometría y separación de receta. |
| `search/size/height-large` | Geometría y separación de receta. |
| `search/size/height-medium` | Geometría y separación de receta. |
| `search/size/height-small` | Geometría y separación de receta. |
| `search/size/icon` | Geometría y separación de receta. |
| `search/spacing/content` | Geometría y separación de receta. |
| `search/spacing/none` | Geometría y separación de receta. |
| `search/spacing/sm` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **SEARCH-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: input, dropdown-menu, app-shell.

## Uso sin backend

Introduce una consulta, pulsa Enter y usa Limpiar búsqueda para devolver el foco al campo. El tamaño predeterminado es medium (40 px). Reserva small para controles locales de menor jerarquía y declara el tamaño que fije una receta.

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

export function SearchExample() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState('');
  return <div className="my-4 max-w-md space-y-2">
    <Search id="demo-search" label="Buscar comprobantes" showLabel
      placeholder="Nombre, RFC o folio" size="medium" value={value}
      onValueChange={setValue} onSearch={setSubmitted}/>
    <p id="demo-search-status" role="status">{submitted ? `Consulta de muestra: ${submitted}` : 'Escribe una consulta y pulsa Enter.'}</p>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [search.tsx](../../src/components/search.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type SearchSize = 'small' | 'medium' | 'large';

export interface SearchProps {
  id?: string;
  label: string;
  showLabel?: boolean;
  placeholder?: string;
  value: string;
  size?: SearchSize;
  disabled?: boolean;
  embedded?: boolean;
  inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>,
    'id' | 'type' | 'className' | 'value' | 'onChange' | 'disabled' | 'placeholder' | 'aria-label'>;
  onValueChange?: (value: string) => void;
  onSearch?: (value: string) => void;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Search: {id, label, showLabel = false, placeholder = 'Search', value, size = 'medium',
  disabled = false, embedded = false, inputProps, onValueChange, onSearch}: SearchProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Label, control y X forman una anatomía fija. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [search.contract.v1.0.0.md](../../../../specs/components/search.contract.v1.0.0.md) · SHA-256 `1bb4091cdfe677eb2b2757ab90d3043fbcdf3048b5ef84249838b238e591e90c`.
- [desktop-control-sizing.amendment.v2.0.0.md](../../../../specs/patterns/desktop-control-sizing.amendment.v2.0.0.md) · SHA-256 `4dbfcebf2b244558135330e934e7604fd13e9f5754e6c7b4ec9648da380835ce`.
- [search.contextual-usage.amendment.v1.0.1.md](../../../../specs/components/search.contextual-usage.amendment.v1.0.1.md) · SHA-256 `d4b03681db37bcef72a7a112fdaa0e6b8ead0f27ae29bfce6416eca678b50367`.
- [contextual-use.capture-and-flows.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.capture-and-flows.amendment.v1.0.0.md) · SHA-256 `7cec7b09184debe2461d0eefc2753726747e0644232d0cddf283ff29f2fd5578`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/search-breadcrumb-item.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
