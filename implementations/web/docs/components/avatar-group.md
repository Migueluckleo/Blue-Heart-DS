# Avatar group · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `AVATAR-GROUP-001` · API local 0.1.0 · categoría identidad.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/avatar-group.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Representar varias identidades asociadas al mismo trabajo de forma compacta.

Usar para participantes, colaboradores o responsables del mismo objeto. Una sola identidad usa Avatar; una lista que necesita acciones individuales requiere un patrón de lista.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| AVATAR-GROUP-001-USE-INTENT-01 | Representar participantes del mismo trabajo | Avatar Group | Varias identidades comparten un contexto y pueden resumirse de forma compacta. |
| AVATAR-GROUP-001-USE-INTENT-02 | Una sola identidad | Avatar | Un grupo de un hijo no es la composición oficial. |
| AVATAR-GROUP-001-USE-INTENT-03 | Operar individualmente sobre personas | Lista del producto | Una fila por persona permite nombres completos y acciones propias. |
| AVATAR-GROUP-001-USE-INTENT-04 | Seleccionar miembros de un equipo | Control de selección real | Las imágenes agrupadas no implementan checkboxes ni multiselección. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| AVATAR-GROUP-001-USE-PART-01 | Avatares visibles | Representan las primeras identidades según el orden del host. | No decidir orden por color o tamaño. |
| AVATAR-GROUP-001-USE-PART-02 | Superposición y anillo | Conservan separación visual de la receta. | No convertir el anillo en foco o disponibilidad. |
| AVATAR-GROUP-001-USE-PART-03 | Contador +N | Resume identidades que no caben en la composición visible. | No interpretarlo como otro usuario o un conteo de notificaciones. |
| AVATAR-GROUP-001-USE-PART-04 | Nombre del grupo | label identifica el conjunto, como Participantes del expediente. | No repetir Usuarios sin contexto en toda la pantalla. |
| AVATAR-GROUP-001-USE-PART-05 | Identidades accesibles | Nombre completo e ID estable por persona. | No reemplazarlos por iniciales como dato fuente. |

### Variantes, tamaños, superficie e iconos

Cuatro tamaños, siempre iguales entre miembros. Slot Avatars nativo para dos a cuatro instancias, sin presencia. Con más de cuatro: mostrar tres y +N donde N=total-3. Los colores alternos y el anillo son propios, no una codificación de permisos. Propuesta: grupos más visibles en regiones de participantes pueden usar extra-large/large; medium/small apoyan filas o metadatos compactos. Mantener siempre el mismo tamaño en miembros y contador.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| AVATAR-GROUP-001-USE-CONFIG-01 | Dos personas | Mostrar ambas con el mismo tamaño. | No crear un +N si no hay excedente. |
| AVATAR-GROUP-001-USE-CONFIG-02 | Tres personas | Mostrar las tres, manteniendo orden estable. | No usar una grande para indicar quién tiene permiso. |
| AVATAR-GROUP-001-USE-CONFIG-03 | Cuatro personas | Mostrar las cuatro según la composición de fuente. | No aplicar tres más +1 antes del umbral. |
| AVATAR-GROUP-001-USE-CONFIG-04 | Más de cuatro | Mostrar tres y +N, con N=total-3. | No copiar +4 como número fijo de la muestra. |
| AVATAR-GROUP-001-USE-CONFIG-05 | XL / L / M / S | Un tamaño uniforme para avatares y contador; elegir por el contexto y la receta. | No mezclar 48/32/24/20 dentro del grupo. |
| AVATAR-GROUP-001-USE-CONFIG-06 | Sin presencia | El grupo no admite indicadores individuales de disponibilidad. | No agregar Dots que la composición excluye. |
| AVATAR-GROUP-001-USE-CONFIG-07 | people | ID, name y campos Avatar permitidos para cada identidad. | No añadir tamaño o presencia individual por fuera del contrato. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| AVATAR-GROUP-001-USE-COPY-01 | Equipo | Participantes del expediente | Nombra el conjunto que se representa. |
| AVATAR-GROUP-001-USE-COPY-02 | +4 fijo | +4 para siete personas reales | Relaciona el contador con los tres visibles. |
| AVATAR-GROUP-001-USE-COPY-03 | Usuarios desconocidos | Nombre completo de cada identidad | Conserva identificación aunque el resumen sea visual. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| AVATAR-GROUP-001-USE-STATE-01 | Grupo válido | Dos o más personas del mismo contexto. | El host aporta lista y total reales. |
| AVATAR-GROUP-001-USE-STATE-02 | Cambio de miembros | Se actualizan datos de people. | Mantener IDs y un orden comprensible sin confundir movimientos con selección. |
| AVATAR-GROUP-001-USE-STATE-03 | Excedente | El total supera cuatro. | Calcular +N con los tres visibles, no con cuatro. |
| AVATAR-GROUP-001-USE-STATE-04 | Imagen fallida | Avatar aplica su fallback individual. | Mantener nombre e identidad del miembro. |
| AVATAR-GROUP-001-USE-STATE-05 | Uno / vacío | No corresponde al grupo oficial. | Usar Avatar o ausencia explícita según tarea. |
| AVATAR-GROUP-001-USE-STATE-06 | Consultar todos | No ocurre automáticamente por pulsar +N. | El host ofrece un acceso real a la lista cuando la tarea lo requiere. |

#### Comportamiento que ya ofrece la implementación

React recibe people con ID y nombre, mantiene orden y calcula overflow. Siete personas producen tres visibles y +4. El contador no abre una lista automáticamente y no son siete puntos de foco.

#### Teclado, foco y acceso

Nombre del grupo y nombres de las identidades, incluido y N más. El host decide cómo consultar la lista completa si hace falta. Conservar las limitaciones de contraste del origen sin inventar colores nuevos.

### Patrones de producto

<a id="avatar-group-001-pattern-01"></a>

#### AVATAR-GROUP-001-PATTERN-01 · Siete participantes de un expediente

**Cuándo usar.** La vista necesita un resumen compacto de colaboradores.

**Antes de interactuar.** Aportar siete identidades con ID y nombre, orden estable y el mismo tamaño para todas; nombrar el conjunto.

**Interacción.** Mostrar tres Avatares y +4. Cada imagen usa el fallback de su propia identidad y el grupo no muestra presencia.

**Resultado.** La persona entiende el número de participantes y puede acceder a una lista completa si el producto ofrece un control explícito.

**Error y recuperación.** Si una foto falla, la inicial o icono no cambia el total ni la persona representada.

**Teclado y foco.** El grupo informativo no añade siete focos; un acceso a la lista tiene un nombre y efecto propios del host.

**Evita.** Copiar +4 en un grupo de cinco, tratar el contador como notificaciones o atribuirle una lista automática.

<a id="avatar-group-001-pattern-02"></a>

#### AVATAR-GROUP-001-PATTERN-02 · Editar responsables del trabajo

**Cuándo usar.** La tarea permite añadir o retirar colaboradores.

**Antes de interactuar.** Separar el resumen Avatar Group del control de gestión, con su lista y selección reales.

**Interacción.** El host confirma cambios y actualiza people; el grupo refleja el resultado sin convertirse en un selector.

**Resultado.** La lista completa conserva nombres y acciones por miembro; el resumen vuelve a calcular el excedente.

**Error y recuperación.** Un fallo conserva el conjunto anterior o explica qué cambio no se completó, sin mostrar una cantidad ficticia.

**Teclado y foco.** Al retirar una fila de la lista externa, conservar un destino lógico; el resumen no roba foco al recalcular.

**Evita.** Usar la superposición como señal de seleccionados o agregar checkboxes dentro de Avatares sin patrón.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| AVATAR-GROUP-001-USE-LAYOUT-01 | Escala | XL/L para regiones más visibles, M/S para apoyo compacto; la receta anfitriona prevalece. | No expresar jerarquía de personas con tamaños distintos. |
| AVATAR-GROUP-001-USE-LAYOUT-02 | Lista larga | El resumen no reemplaza la consulta de nombres cuando es necesaria. | No esconder participantes críticos detrás de un número sin acceso al detalle. |
| AVATAR-GROUP-001-USE-LAYOUT-03 | Cantidad y orden | El total y el orden proceden del mismo conjunto real. | No contar identidades duplicadas o reordenar al azar tras cada carga. |
| AVATAR-GROUP-001-USE-LAYOUT-04 | Colores | Los colores alternos y anillos son propios de la representación. | No usarlos como codificación de permisos, presencia o severidad. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Total real, orden significativo, identidades, recurso e interacción para consultar participantes.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre del conjunto, por ejemplo Participantes del expediente. |
| `size` | Opcional: `AvatarSize` | Un mismo tamaño para todas las identidades y el contador. |
| `people` | Requerida en su caso: `readonly [AvatarGroupPerson,AvatarGroupPerson,...AvatarGroupPerson[]]` | Identidades con id/name y datos Avatar admitidos (initials/imageSrc/icon), sin presencia ni tamaño individual. |
| `id` | Requerida en su caso: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `name` | Requerida en su caso: `string` | Nombre completo de cada identidad del grupo; conserva accesibilidad y no calcula iniciales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **10 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `avatar/color/bg/group-alternate-positive` | Roles de contenido/estado/superficie. |
| `avatar/color/bg/group-alternate-warning` | Roles de contenido/estado/superficie. |
| `avatar/color/bg/group-overflow-default` | Roles de contenido/estado/superficie. |
| `avatar/color/bg/primary-default` | Roles de contenido/estado/superficie. |
| `avatar/color/text/group-overflow-default` | Roles de contenido/estado/superficie. |
| `avatar/color/text/inverse` | Roles de contenido/estado/superficie. |
| `avatar/spacing/group-overlap-compact` | Geometría y separación de receta. |
| `avatar/spacing/group-overlap-extra-large` | Geometría y separación de receta. |
| `avatar/spacing/group-overlap-large` | Geometría y separación de receta. |
| `avatar/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **AVATAR-GROUP-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: avatar, dot.

## Uso sin backend

Siete identidades producen tres representaciones y el contador +4.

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

export function AvatarGroupExample() {
  return <div className="my-4">
    <AvatarGroup label="Participantes de muestra" people={[
      {id:'1',name:'Julia Ávila',initials:'JÁ'},
      {id:'2',name:'María Álvarez',initials:'MÁ'},
      {id:'3',name:'Karla Martínez',initials:'KM'},
      {id:'4',name:'Hugo Lara',initials:'HL'},
      {id:'5',name:'Sofía Ortega',initials:'SO'},
      {id:'6',name:'Diego Peña',initials:'DP'},
      {id:'7',name:'Andrea Núñez',initials:'AN'},
    ]}/>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [avatar-group.tsx](../../src/components/avatar-group.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type AvatarGroupPerson = Omit<AvatarProps,'size'|'presence'|'decorative'|'name'> & {
  id: string;
  name: string;
};

export interface AvatarGroupProps {
  label: string;
  size?: AvatarSize;
  people: readonly [AvatarGroupPerson,AvatarGroupPerson,...AvatarGroupPerson[]];
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
AvatarGroup: {label, size = 'extra-large', people}: AvatarGroupProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Avatars es un Slot nativo de 2 a 4 instancias. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [avatar-group.contract.v1.0.0.md](../../../../specs/components/avatar-group.contract.v1.0.0.md) · SHA-256 `43a8a2744c029bdb9b8044c6f78f5d9dda205076ea0d1e57bd3dc71c7dbf62a2`.
- [avatar-group.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/avatar-group.contextual-usage.amendment.v1.0.0.md) · SHA-256 `ac50e370efc70794c38b43d9ec9c52c9352a975d62fbc0f1ab4aaa225759e723`.
- [contextual-use.identity-and-brand.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.identity-and-brand.amendment.v1.0.0.md) · SHA-256 `924c0931c7f691e1e2b62a0174ef08f31e59dd327aead21a7939fbe55a7240fb`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/avatar.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
