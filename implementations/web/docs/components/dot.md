# Dot · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `DOT-001` · API local 0.1.0 · categoría estado.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/dot.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

### Elegir la familia y el significado

**DOT-INTENT-01.** Dot complementa una identidad, sección, control o resumen con presencia, novedades o una cantidad breve. No es acción ni recibe foco. El anfitrión conserva nombre, operación y alcance. Para estado consultable con texto usa Badge; para criterio o selección usa el control pertinente; para espera usa Loader; para sección hermana usa Tabs. Un círculo, color o número no determina familia.

| Tipo | Cuándo usar | Haz | Evita |
|---|---|---|---|
| active | Persona o canal disponible en un contexto definido. | Junto a identidad y «Atención disponible». | Interpretarlo como operación exitosa, permiso o autorización. |
| busy | Persona o canal ocupado. | Texto como «Ana está ocupada». | Usarlo como Loader o total de pendientes. |
| inactive | Persona o canal no disponible. | Explica el estado en ese contexto. | Deducir bloqueo, error o cierre de sesión. |
| notification | Hay novedades en un acceso o sección. | Define qué lo enciende y qué lo limpia. | Confundirlo con error, urgencia crítica o cantidad exacta. |
| count / count-multi | Cantidad con objeto y alcance. | «12 comprobantes seleccionados». | Un número sin unidad o un control adicional. |
| count-expand | Texto del límite definido por el anfitrión. | «99+», si ese es el umbral real de producto. | Esperar conversión automática de 100 o un umbral universal. |

**DOT-CONTEXT-01.** Busy y notification pueden compartir color alert. Acompañar presencia con texto o nombre accesible; no depender del color ni redibujar un semáforo. No hay temporizador, consulta de disponibilidad ni política de lectura incorporados.

### Conteos, cero, límites y accesibilidad

**DOT-COUNT-01.** Antes de componer, declarar qué se cuenta, colección/alcance, fuente del dato, formato y actualización. Cantidad visible, contenido abierto/afectado y nombre accesible coinciden. No mezclar total, filtrado, histórico o selección. Count y Max count son strings independientes; no consultan datos, localizan números ni calculan límites.

**DOT-COUNT-02.** Para novedades, ocultar la señal cuando no quedan pendientes. Conservar cero si es un dato significativo del anfitrión, por ejemplo una sección habilitada con estado vacío. Dato desconocido, carga o consulta fallida no equivalen a cero. Definir explícitamente cualquier límite; «99+» es ejemplo del anfitrión, no regla universal.

**DOT-ACCESS-01.** Dot web es aria-hidden y no interactivo. Comunicar significado o cantidad desde el nombre/texto accesible del anfitrión; no añadir una segunda parada Tab. «Abrir notificaciones, 12 sin leer» identifica acción y objeto. En Tab, conservar Label visible y usar el nombre accesible del conjunto cuando corresponda. Los anuncios de actualización, si se necesitan, pertenecen al anfitrión.

### Todas las variables existentes

| Dimensión | Uso y restricciones |
|---|---|
| Señales sin número | active/busy/inactive/notification, solo color=default, large 16 px / medium 12 px / small 8 px. |
| Contadores | count/count-multi/count-expand, large alto 20 px o medium alto 16 px; no existe contador small. |
| Texto | Count large Manrope Bold 12/16; medium 10/16. No encoger tipografía para acomodar dígitos. |
| Ancho | Un dígito conserva la forma compacta. Count-multi y count-expand usan 8 px por lado y ancho ajustado al texto. No igualar ancho de 12 y 2,600. |
| Color de contador | default conserva rol alert sin implicar error; brand sigue tema; neutral corresponde, entre otros casos, al resumen de selección; white conserva texto y contorno oscuros. |
| Contorno | Conserva separador de 1 px exterior y radio completo. No sustituir por círculo privado ni escalar con transform. |
| Temas | Contable, Administrativo, Servicios y Personas usan sus aliases. Cambiar tema no cambia significado ni urgencia. |
| Estados | No hay hover, pressed, focus, disabled, selected ni loading propios de Dot. |

**DOT-MAPPING-01.** Figma expone count-multi; React mantiene `type="count"` y detecta dos o más dígitos decimales, incluso con separadores como `2,600`. No pasar `type="count-multi"` a React. `type="count-expand"` muestra `maxCount`, independiente de `count`. Datos base y enmienda suman 36 variantes: 12 señales y 24 contadores. Texto, color visible y número de muestra no crean variantes adicionales.

**DOT-COMPOSITION-01.** Preservar tamaño y receta exigidos por el anfitrión. No inferir que Dot large mide lo mismo en presencia y conteo ni que coincide con un Button large. En Icon Button: large=count/large, medium=count/medium, small=notification/small sin números; danger no admite Dot. Inverse de Ghost no cambia Dot a white. Floating Actions usa large/neutral en su patrón de selección; el umbral de dos registros no es una regla universal de Dot.

## Uso sin backend

Consulta presencia y conteos en el contexto de su anfitrión. Los conteos de dos o más dígitos y Count expand usan 8 px de padding por lado.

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

export function DotExample() {
  return <ul id="demo-dot" className="my-4 flex flex-wrap items-center gap-6">
    <li className="flex items-center gap-2"><Dot type="active"/> Atención disponible</li>
    <li className="flex items-center gap-2">
      <Dot type="count" color="brand" count="7"/>
      <span><span className="sr-only">7 </span>Pendientes</span>
    </li>
    <li className="flex items-center gap-2">
      <Dot type="count-expand" color="white" maxCount="99+"/>
      <span><span className="sr-only">Más de 99 </span>Mensajes</span>
    </li>
  </ul>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [dot.tsx](../../src/components/dot.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type DotSize = 'large' | 'medium' | 'small';

export type DotColor = 'default' | 'brand' | 'neutral' | 'white';

export type DotProps =
  | { type: 'active' | 'busy' | 'inactive' | 'notification'; size?: DotSize; color?: 'default'; count?: never; maxCount?: never }
  | { type: 'count'; size?: Exclude<DotSize, 'small'>; color?: DotColor; count?: string; maxCount?: never }
  | { type: 'count-expand'; size?: Exclude<DotSize, 'small'>; color?: DotColor; maxCount?: string; count?: never };
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Dot: {type, size = 'large', color = 'default', count = '1', maxCount = '99+'}: DotProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Count y Max count son propiedades acotadas de texto. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [dot.contract.v1.0.0.md](../../../../specs/components/dot.contract.v1.0.0.md) · SHA-256 `2e01e6bcd3e74bf268465fd7518d879127bf5ef5c285a5922fc39fc5bb0c3903`.
- [tabs.local-navigation.amendment.v1.0.0.md](../../../../specs/patterns/tabs.local-navigation.amendment.v1.0.0.md) · SHA-256 `46195cdb9d425f2cef773a5b0686c1760d8a6511bb36319b085538608242e7e9`.
- [dot.count-multi.amendment.v1.0.0.md](../../../../specs/components/dot.count-multi.amendment.v1.0.0.md) · SHA-256 `a18114caf1db1c995341c20ede4477256a942f5dc72e0e79ecdcf4ba25e4ae62`.
- [tables-pagination-selection.amendment.v1.0.0.md](../../../../specs/patterns/tables-pagination-selection.amendment.v1.0.0.md) · SHA-256 `e72825cdddb887203fb061fb09c14847a39c08ed2c0ff9f26bcc1b5fe0558326`.
- [dot.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/dot.contextual-usage.amendment.v1.0.0.md) · SHA-256 `0ba35e6aae79c3df61fc4bb780825593788625781cc7645e38a60eb63246aecd`.
- [dot-icon-button.signals-actions.amendment.v1.0.0.md](../../../../specs/patterns/dot-icon-button.signals-actions.amendment.v1.0.0.md) · SHA-256 `89f25633def7e97a5d32060781f3e81b006dbd32c2b2ff53bb6efcd34ba53d41`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/floating-actions.selection-scope.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
