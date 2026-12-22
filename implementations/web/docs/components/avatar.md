# Avatar · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `AVATAR-001` · API local 0.1.0 · categoría identidad.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/avatar.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Representar una persona o entidad con una imagen, iniciales o un icono.

Usar para apoyar identificación. Una acción de cuenta requiere un control anfitrión; presencia necesita significado real y no es lo mismo que una novedad.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| AVATAR-001-USE-INTENT-01 | Representar una persona o entidad | Avatar | Apoya la identificación mediante imagen, iniciales o icono. |
| AVATAR-001-USE-INTENT-02 | Abrir opciones de cuenta | User Selector o control anfitrión | Avatar no añade acción ni estado de menú propio. |
| AVATAR-001-USE-INTENT-03 | Representar varias identidades | Avatar Group | La agrupación y el overflow tienen reglas propias. |
| AVATAR-001-USE-INTENT-04 | Comunicar estado de un registro | Badge / texto de estado | La presencia no equivale a éxito, error ni aprobación de un documento. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| AVATAR-001-USE-PART-01 | Imagen | Primera representación cuando imageSrc está disponible y funciona. | No tratar una imagen rota como identidad válida. |
| AVATAR-001-USE-PART-02 | Iniciales | Texto proporcionado por el host a partir de un nombre fiable. | No asumir que name las calcula automáticamente. |
| AVATAR-001-USE-PART-03 | Icono | Fallback oficial; por defecto representa usuario. | No usarlo para insinuar un permiso. |
| AVATAR-001-USE-PART-04 | Nombre accesible | Identidad completa, independiente del aspecto visual. | No exponer solo JÁ si hay personas con las mismas iniciales. |
| AVATAR-001-USE-PART-05 | Presence opcional | active/busy/inactive con significado real de disponibilidad. | No usarla como conteo o notificación. |
| AVATAR-001-USE-PART-06 | Decorative | Evita repetir identidad cuando el contexto ya la nombra. | No ocultar la única identificación disponible. |

### Variantes, tamaños, superficie e iconos

Doce combinaciones: image/icon/text en cuatro tamaños extra-large/large/medium/small. El grupo o control anfitrión fija el tamaño pertinente. Presencia opcional active/busy/inactive usa Dot: 16/12/8 px según tamaño. No representa alertas o un contador. Diámetros extra-large/large/medium/small: 48/32/24/20 px. Propuesta de elección: extra-large para identidad protagonista o receta de cuenta; large en encabezado local; medium en fila; small como apoyo compacto, sin reemplazar los tamaños fijados por un anfitrión oficial.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| AVATAR-001-USE-CONFIG-01 | extra-large · 48 px | Identidad protagonista o receta de cuenta, como User Selector. | No cambiar una receta anfitriona que fija otro uso. |
| AVATAR-001-USE-CONFIG-02 | large · 32 px | Identidad visible en encabezado local o grupo principal con espacio suficiente. | No asumir 40 px por analogía con Buttons. |
| AVATAR-001-USE-CONFIG-03 | medium · 24 px | Identidad en fila o Metadata compacta con nombre próximo. | No borrar el nombre para ahorrar espacio. |
| AVATAR-001-USE-CONFIG-04 | small · 20 px | Apoyo compacto donde el contexto ya identifica a la persona. | No usarlo como único objetivo interactivo de una acción crítica. |
| AVATAR-001-USE-CONFIG-05 | image / text / icon | Tres representaciones de una misma identidad; prioridad imagen, iniciales y después icono. | No cambiar la persona al alternar fallback. |
| AVATAR-001-USE-CONFIG-06 | presence=active / busy / inactive | Disponibilidad real y comprensible, no una categoría del registro. | No añadir presencia por decoración. |
| AVATAR-001-USE-CONFIG-07 | Dot de presencia | 16/12/8/8 px para XL/L/M/S según receta. | No sustituir por un contador de notificaciones. |
| AVATAR-001-USE-CONFIG-08 | decorative=true | El nombre cercano o el control ya anuncian la misma identidad. | No duplicar el nombre en ambos elementos. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| AVATAR-001-USE-COPY-01 | JÁ | José Álvarez | El nombre completo distingue la identidad. |
| AVATAR-001-USE-COPY-02 | Punto verde | Disponible, si ese es el significado real | La presencia debe poder comprenderse sin color. |
| AVATAR-001-USE-COPY-03 | Usuario X de muestra | Nombre de la identidad asociada al registro | La representación no inventa una persona. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| AVATAR-001-USE-STATE-01 | Imagen disponible | Se usa imageSrc válido. | Mantener el nombre aunque la foto parezca reconocible. |
| AVATAR-001-USE-STATE-02 | Imagen fallida | La implementación cae a iniciales o icono. | No perder identidad accesible ni mostrar otra persona. |
| AVATAR-001-USE-STATE-03 | Sin imagen | Se usan initials aportadas o icono fallback. | El host calcula iniciales conservando acentos y Ñ. |
| AVATAR-001-USE-STATE-04 | Presencia cambia | El dato de disponibilidad se actualiza por una fuente real. | Conservar identificación textual; no anunciar cada cambio como alerta urgente. |
| AVATAR-001-USE-STATE-05 | Dentro de control | El host aporta botón/enlace y su acción. | Avatar no agrega un segundo punto de foco. |
| AVATAR-001-USE-STATE-06 | Decorativo | La identidad ya está expresada en el contexto. | No hacer depender una operación de una imagen oculta a asistencia. |

#### Comportamiento que ya ofrece la implementación

Prioridad visual: imagen disponible, después initials aportadas, después icono User por defecto. Si falla la imagen se usa el fallback. El componente no calcula iniciales desde name. No convierte la identidad en enlace o botón.

#### Teclado, foco y acceso

Aportar nombre completo y presencia entendible; decorative=true cuando el texto vecino ya aporta lo mismo. Conservar acentos y Ñ al calcular iniciales en el host. Si la imagen es parte de un control, ese control aporta nombre, foco y área de interacción.

### Patrones de producto

<a id="avatar-001-pattern-01"></a>

#### AVATAR-001-PATTERN-01 · Responsable de un expediente

**Cuándo usar.** Una fila muestra quién tiene asignado un expediente.

**Antes de interactuar.** Aportar ID/nombre fiable desde el registro y elegir medium o el tamaño prescrito por la composición; decidir si se muestra foto o iniciales.

**Interacción.** Presentar el Avatar junto al nombre del responsable; marcarlo decorativo si ambos representan la misma identidad.

**Resultado.** La fila sigue identificable si la imagen falla porque nombre y fallback permanecen coherentes.

**Error y recuperación.** Si no se conoce responsable, mostrar una ausencia explícita del producto; no asignar una foto de ejemplo.

**Teclado y foco.** El Avatar informativo queda fuera de Tab; la acción de abrir perfil, si existe, pertenece a un control con nombre.

**Evita.** Usar el punto de presencia como estado Aprobado del expediente o crear dos focos para un mismo perfil.

<a id="avatar-001-pattern-02"></a>

#### AVATAR-001-PATTERN-02 · Identidad en un control de cuenta

**Cuándo usar.** Header permite abrir las opciones de la cuenta activa.

**Antes de interactuar.** Usar User Selector con su Avatar extra-large decorativo y sin presencia, en lugar de inventar una variante de Avatar clicable.

**Interacción.** El control anfitrión nombra Cuenta de Nombre y gestiona apertura; Avatar solo representa.

**Resultado.** Los cambios de imagen no alteran sesión ni nombre; el fallback sigue perteneciendo a la misma cuenta.

**Error y recuperación.** Una imagen no disponible no impide abrir el menú ni sustituye al usuario real.

**Teclado y foco.** El foco y el área activable pertenecen al selector; no añadir Tab al SVG o imagen.

**Evita.** Derivar iniciales de un RFC, añadir onClick no público a Avatar o ocultar la identidad completa.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| AVATAR-001-USE-LAYOUT-01 | Tamaños de grupo | Mantener una escala coherente con la región y la receta del anfitrión. | No mezclar tamaños para indicar rango de permisos. |
| AVATAR-001-USE-LAYOUT-02 | Nombre próximo | Conservar texto suficiente cuando la imagen no basta. | No obligar a reconocer personas por una foto pequeña. |
| AVATAR-001-USE-LAYOUT-03 | Colores | Roles de identidad y presencia conservan su semántica de fuente. | No convertir cada fondo de iniciales en una categoría nueva. |
| AVATAR-001-USE-LAYOUT-04 | Interacción | Si se usa como acceso, el host aporta nombre, área y foco del control real. | No declarar que 20 px de imagen acredita por sí solo un objetivo táctil adecuado. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Identidad fiable, recurso autorizado, iniciales, estado de presencia y decisión decorativa.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `name` | Opcional: `string` | Nombre completo de la identidad para su representación accesible; no calcula initials. |
| `initials` | Opcional: `string` | Texto ya calculado por el host desde el nombre fiable; no se deriva automáticamente. |
| `imageSrc` | Opcional: `string` | Imagen prioritaria; si falla, se usa initials o icon. |
| `size` | Opcional: `AvatarSize` | Elegir uno de los tamaños oficiales por espacio y jerarquía del anfitrión; respetar recetas específicas. |
| `icon` | Opcional: `Icon` | Swap de icono oficial con la identidad, peso y caja de la receta; no añade una acción nueva. |
| `presence` | Opcional: `AvatarPresence` | active/busy/inactive con significado real; no implica notificaciones. |
| `decorative` | Opcional: `boolean` | Oculta la representación a asistencia cuando el contexto ya nombra la identidad. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **28 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `avatar/border/width-regular` | Geometría y separación de receta. |
| `avatar/color/bg/primary-default` | Roles de contenido/estado/superficie. |
| `avatar/color/icon/inverse` | Roles de contenido/estado/superficie. |
| `avatar/color/stroke/separator` | Roles de contenido/estado/superficie. |
| `avatar/color/text/inverse` | Roles de contenido/estado/superficie. |
| `avatar/font/family` | Escala y tipografía de receta. |
| `avatar/font/initials-style` | Escala y tipografía de receta. |
| `avatar/font/letter-spacing` | Escala y tipografía de receta. |
| `avatar/font/line-height-compact` | Escala y tipografía de receta. |
| `avatar/font/line-height-extra-large` | Escala y tipografía de receta. |
| `avatar/font/size-compact` | Escala y tipografía de receta. |
| `avatar/font/size-extra-large` | Escala y tipografía de receta. |
| `avatar/font/size-large` | Escala y tipografía de receta. |
| `avatar/radius/container` | Geometría y separación de receta. |
| `avatar/size/content-compact` | Geometría y separación de receta. |
| `avatar/size/content-regular` | Geometría y separación de receta. |
| `avatar/size/extra-large` | Geometría y separación de receta. |
| `avatar/size/large` | Geometría y separación de receta. |
| `avatar/size/medium` | Geometría y separación de receta. |
| `avatar/size/small` | Geometría y separación de receta. |
| `avatar/spacing/none` | Geometría y separación de receta. |
| `dot/border/width-regular` | Geometría y separación de receta. |
| `dot/color/bg/active` | Roles de contenido/estado/superficie. |
| `dot/color/stroke/separator` | Roles de contenido/estado/superficie. |
| `dot/radius/container` | Geometría y separación de receta. |
| `dot/size/presence-large-count-medium` | Geometría y separación de receta. |
| `dot/size/presence-medium` | Geometría y separación de receta. |
| `dot/size/presence-small` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **AVATAR-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: avatar-group, user-selector, dot.

## Uso sin backend

Compara fotografía local, iniciales y glyph. La variante de fotografía nativa queda pendiente de autorización de transferencia.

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

export function AvatarExample() {
  return <div className="my-4 flex items-center gap-4">
    <Avatar name="Cuenta de muestra" imageSrc="/assets/avatar-portrait.png" initials="JA" presence="active"/>
    <Avatar name="Julia Ávila" initials="JÁ" size="large" presence="busy"/>
    <Avatar name="Cuenta de trabajo" size="medium"/>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [avatar.tsx](../../src/components/avatar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type AvatarSize = 'extra-large' | 'large' | 'medium' | 'small';

export type AvatarPresence = 'active' | 'busy' | 'inactive';

export interface AvatarProps {
  name?: string;
  initials?: string;
  imageSrc?: string;
  size?: AvatarSize;
  icon?: Icon;
  presence?: AvatarPresence;
  decorative?: boolean;
}

const presenceText: Record<AvatarPresence,string> = {active:'Disponible',busy:'Ocupado',inactive:'Inactivo'};
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Avatar: {name, initials, imageSrc, size = 'extra-large', icon: Glyph = UserIcon,
  presence, decorative = false}: AvatarProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Composición fija y propiedades acotadas. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [avatar.contract.v1.0.0.md](../../../../specs/components/avatar.contract.v1.0.0.md) · SHA-256 `70f70507b073c37ca689301ed3617e0f01248affc4e5a65c462537eb1840a11a`.
- [avatar.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/avatar.contextual-usage.amendment.v1.0.0.md) · SHA-256 `f5afbd08ea2b0088de2caea3fbede6b1b9efdf4a81afbb8dd1d951a3e5c2b22a`.
- [contextual-use.identity-and-brand.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.identity-and-brand.amendment.v1.0.0.md) · SHA-256 `924c0931c7f691e1e2b62a0174ef08f31e59dd327aead21a7939fbe55a7240fb`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/avatar.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
