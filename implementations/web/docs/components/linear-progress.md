# Linear Progress Bar · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `LINEAR-PROGRESS-001` · API local 0.1.0 · categoría estado.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/linear-progress.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Comunicar el avance cuantificable o la fase indeterminada de un proceso real.

Usar cuando la longitud del riel ayuda a leer avance. Para actividad sin medida y sin necesidad de riel puede bastar Loader. Stepper nombra etapas; no es una barra porcentual.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-INTENT-01 | Medir una operación con total conocido | Linear Progress determinado | El valor puede justificarse con unidades completadas y total. |
| LINEAR-PROGRESS-001-USE-INTENT-02 | Actividad de total desconocido | Indeterminado o Loader según región | Se comunica espera sin una cifra inventada. |
| LINEAR-PROGRESS-001-USE-INTENT-03 | Marcar tareas secuenciales | Stepper | Las etapas tienen nombres y validación propia. |
| LINEAR-PROGRESS-001-USE-INTENT-04 | Mostrar uso de un plan | Chat Plan Usage | El consumo no finaliza al alcanzar la derecha del riel. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-PART-01 | Label y Header | Nombran proceso y alojan el valor visible cuando se muestran. | No dejar un encabezado vacío reservado al ocultarlo. |
| LINEAR-PROGRESS-001-USE-PART-02 | Riel | Representa una magnitud 0-100 o actividad indeterminada. | No animarlo como reloj de duración. |
| LINEAR-PROGRESS-001-USE-PART-03 | Value visible | Porcentaje o texto equivalente del avance real. | No mostrar una cifra que contradiga aria-valuenow. |
| LINEAR-PROGRESS-001-USE-PART-04 | Helper | Aporta unidad, alcance o corrección útil bajo el riel. | No depender del color para explicar una interrupción. |
| LINEAR-PROGRESS-001-USE-PART-05 | Tipo | Primary/success/warning/caution/error expresan condición del proceso. | No elegir tipo por el color de marca preferido. |

### Variantes, tamaños, superficie e iconos

Tamaños small/medium/large con riel 4/8/12 px y mínimo 120 px. Tipos primary, success, warning, caution y error; Caution es naranja y no se confunde con warning ámbar. Header, Label, Value y Helper son visibilidades independientes. Las muestras 0/25/50/75/100 no limitan los valores web. Propuesta: small para espacio compacto, medium para seguimiento de sección y large cuando la jerarquía del proceso lo necesita o lo fija File Upload. Un mayor grosor no significa mayor severidad.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-CONFIG-01 | small · riel 4 px | Seguimiento compacto dentro de una región con contexto claro. | No usarlo como separador decorativo. |
| LINEAR-PROGRESS-001-USE-CONFIG-02 | medium · riel 8 px | Seguimiento de sección con espacio para nombre, cifra y ayuda. | No suponer que más grosor significa más avance. |
| LINEAR-PROGRESS-001-USE-CONFIG-03 | large · riel 12 px | Proceso destacado o receta prescrita, como File Upload success. | No asignarlo a todos los errores por severidad. |
| LINEAR-PROGRESS-001-USE-CONFIG-04 | primary | Proceso en curso sin condición especial. | No usar success antes de confirmar el resultado. |
| LINEAR-PROGRESS-001-USE-CONFIG-05 | success | Final confirmado del paso representado. | No confundir 100 por ciento transferido con procesamiento final si todavía falta. |
| LINEAR-PROGRESS-001-USE-CONFIG-06 | warning | Advertencia ámbar del proceso que necesita comprensión o atención. | No sustituir el mensaje por el color. |
| LINEAR-PROGRESS-001-USE-CONFIG-07 | caution | Precaución naranja según la familia, distinta de warning. | No renombrarla como error ni fusionarla con warning. |
| LINEAR-PROGRESS-001-USE-CONFIG-08 | error | Fallo conocido que el host puede explicar. | No borrar el avance útil ni dejar una falsa espera continua. |
| LINEAR-PROGRESS-001-USE-CONFIG-09 | showHeader=false | La receta no necesita la fila superior; se retira completa. | No asumir que showLabel o showValue dejan un hueco reservado. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-COPY-01 | Cargando | Procesando comprobantes | Nombra la operación que se mide. |
| LINEAR-PROGRESS-001-USE-COPY-02 | 50% aislado | 2 de 4 comprobantes | Hace interpretable la cifra; el porcentaje calculado debe coincidir. |
| LINEAR-PROGRESS-001-USE-COPY-03 | Error | No se procesaron 2 comprobantes; revisa el detalle | Explica el alcance pendiente y la salida. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-STATE-01 | value finito | Porcentaje determinado y acotado a 0-100. | Calcularlo con datos reales y mantener unidad visible cuando ayuda. |
| LINEAR-PROGRESS-001-USE-STATE-02 | value omitido / no finito | Proceso indeterminado sin aria-valuenow. | No mostrar 0 por ciento como si se conociera el total. |
| LINEAR-PROGRESS-001-USE-STATE-03 | value=0 | Total conocido con ningún elemento completado. | Distinguirlo de desconocido o petición fallida. |
| LINEAR-PROGRESS-001-USE-STATE-04 | Avance parcial | Hay unidades efectivamente completadas. | Actualizar en incrementos útiles sin anuncios por cada mínimo cambio. |
| LINEAR-PROGRESS-001-USE-STATE-05 | value=100 | La medida llegó a su total. | Confirmar el resultado del paso y decidir si hay otra fase distinta. |
| LINEAR-PROGRESS-001-USE-STATE-06 | Fallo parcial | El proceso no pudo completar todo su alcance. | Explicar qué quedó y qué se puede reintentar; no reiniciar visualmente a cero sin motivo. |

#### Comportamiento que ya ofrece la implementación

value finito produce porcentaje determinado, acotado a 0-100. Omitirlo produce indeterminado, sin aria-valuenow. valueText aporta formato significativo, no cambia el número. Ocultar Header elimina la fila reservada, aunque Label o Value estuvieran activos.

#### Teclado, foco y acceso

Progressbar con nombre y valor real; explicar advertencias/fallos con texto y conservar avance alcanzado. No anunciar cada cambio mínimo. El indeterminado respeta movimiento reducido. Conservar roles y contraste de la fuente.

### Patrones de producto

<a id="linear-progress-001-pattern-01"></a>

#### LINEAR-PROGRESS-001-PATTERN-01 · Lote con total conocido

**Cuándo usar.** Se procesan cuatro comprobantes identificados.

**Antes de interactuar.** Definir cuándo una unidad cuenta como completada y qué ocurre con los fallos; nombre y total deben estar disponibles.

**Interacción.** Tras dos resultados confirmados, el host calcula 50 y puede mostrar 2 de 4 comprobantes en valueText.

**Resultado.** Al completar los cuatro, retirar la espera o presentar success según la receta; comunicar el resultado real.

**Error y recuperación.** Si dos fallan, conservar el detalle y una recuperación parcial válida; no afirmar éxito global por haber recibido las cuatro respuestas.

**Teclado y foco.** El progreso no recibe foco; el control de detalle o reintento lo recibe cuando la persona lo activa.

**Evita.** Incrementar value con un reloj o hacer que valueText diga 3 de 4 cuando el valor sigue en 50.

<a id="linear-progress-001-pattern-02"></a>

#### LINEAR-PROGRESS-001-PATTERN-02 · Fase de preparación sin total

**Cuándo usar.** Una importación primero analiza el archivo y luego conoce el número de elementos.

**Antes de interactuar.** Nombrar Preparando importación y omitir value; no escribir 0 por ciento antes de conocer la medida.

**Interacción.** El host cambia a determinado al disponer del total y explica la fase que ahora se mide.

**Resultado.** La persona distingue preparar, procesar y resultado; cada cifra tiene un denominador real.

**Error y recuperación.** Un fallo de análisis muestra el problema y retira la espera; puede permitir elegir otro archivo sin borrar lo recuperable.

**Teclado y foco.** No saltar el foco por cambiar de indeterminado a determinado; anunciar solo el cambio de fase útil.

**Evita.** Presentar la duración de análisis como una proporción del lote sin datos que la sustenten.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-LAYOUT-01 | Ancho | Conservar al menos 120 px de riel y una región donde las cifras se comprendan. | No comprimir hasta que los avances sean indistinguibles. |
| LINEAR-PROGRESS-001-USE-LAYOUT-02 | Header y ayuda | Permitir texto largo y reflujo; la unidad no debe perderse al estrechar. | No superponer valor con Label. |
| LINEAR-PROGRESS-001-USE-LAYOUT-03 | Varias operaciones | Cada riel requiere un nombre y alcance distinguibles. | No sumar porcentajes de tareas heterogéneas como total ficticio. |
| LINEAR-PROGRESS-001-USE-LAYOUT-04 | Temas y superficie | Respetar roles de tipo y contraste de fuente; las cuatro marcas no alteran el porcentaje. | No usar el color de tema para cambiar la condición del proceso. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Medición, total, estado confirmado, razón de la falla, reintento, visibilidad y texto como 2 de 4 archivos.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Opcional: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `helperText` | Opcional: `string` | Ayuda o explicación de corrección asociada al control, con texto concreto. |
| `value` | Opcional: `number` | Porcentaje real, no una fracción 0-1. Ausente/no finito produce indeterminado; se acota a 0-100. |
| `valueText` | Opcional: `string` | Formato accesible y visible del progreso, por ejemplo 2 de 4; debe coincidir con value. |
| `size` | Opcional: `LinearProgressSize` | Elegir uno de los tamaños oficiales por espacio y jerarquía del anfitrión; respetar recetas específicas. |
| `type` | Opcional: `LinearProgressType` | primary/progreso, success/final confirmado, warning/atención, caution/precaución o error/falla; explicar en texto. |
| `showLabel` | Opcional: `boolean` | Visibilidad del texto de etiqueta; mantener el nombre accesible. |
| `showValue` | Opcional: `boolean` | Muestra el valor o porcentaje visible; conservar nombre y valor accesibles del proceso. |
| `showHelperText` | Opcional: `boolean` | Controla la ayuda bajo el indicador; conservar explicación de advertencias y errores. |
| `showHeader` | Opcional: `boolean` | Retira toda la fila de título/valor sin dejar hueco; no elimina nombre accesible. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **22 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `linear-progress/color/indicator/error` | Roles de contenido/estado/superficie. |
| `linear-progress/color/indicator/primary` | Roles de contenido/estado/superficie. |
| `linear-progress/color/indicator/success` | Roles de contenido/estado/superficie. |
| `linear-progress/color/indicator/warning` | Roles de contenido/estado/superficie. |
| `linear-progress/color/text/default` | Roles de contenido/estado/superficie. |
| `linear-progress/color/text/helper` | Roles de contenido/estado/superficie. |
| `linear-progress/color/track/default` | Roles de contenido/estado/superficie. |
| `linear-progress/font/family` | Escala y tipografía de receta. |
| `linear-progress/font/letter-spacing` | Escala y tipografía de receta. |
| `linear-progress/font/line-height-16` | Escala y tipografía de receta. |
| `linear-progress/font/line-height-20` | Escala y tipografía de receta. |
| `linear-progress/font/size-12` | Escala y tipografía de receta. |
| `linear-progress/font/size-14` | Escala y tipografía de receta. |
| `linear-progress/font/style` | Escala y tipografía de receta. |
| `linear-progress/radius/track` | Geometría y separación de receta. |
| `linear-progress/size/height-large` | Geometría y separación de receta. |
| `linear-progress/size/height-medium` | Geometría y separación de receta. |
| `linear-progress/size/height-small` | Geometría y separación de receta. |
| `linear-progress/size/min-width` | Geometría y separación de receta. |
| `linear-progress/spacing/content` | Geometría y separación de receta. |
| `linear-progress/spacing/header` | Geometría y separación de receta. |
| `linear-progress/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **LINEAR-PROGRESS-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: loader, file-upload, inline-notification.

## Uso sin backend

Completa cuatro pasos de muestra para ver el avance controlado. El segundo indicador representa un total desconocido. Caution usa la gama caution-orange en los cuatro temas. Badge Caution no tiene borde; Linear Progress Caution conserva el valor real y admite indeterminado.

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

export function LinearProgressExample() {
  const [value, setValue] = useState(0);
  return <div className="my-4 max-w-md space-y-4">
    <LinearProgress id="demo-progress" label="Cargando comprobantes" size="medium"
      value={value} type={value === 100 ? 'success' : 'primary'}
      helperText={value === 100 ? 'Carga de muestra completada' : `${value / 25} de 4 comprobantes`}/>
    <button type="button" className="rounded border px-3 py-2" disabled={value === 100}
      onClick={() => setValue(current => Math.min(100, current + 25))}>Completar siguiente paso de muestra</button>
    <LinearProgress id="demo-progress-unknown" label="Calculando total" size="large"/>
    <LinearProgress id="demo-progress-caution" label="Revisar capacidad disponible" type="caution" value={75}
      helperText="Precaución de muestra · El anfitrión aporta el significado del estado"/>
    <LinearProgress id="demo-progress-caution-unknown" label="Verificación con precaución" type="caution" size="large"/>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [linear-progress.tsx](../../src/components/linear-progress.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type LinearProgressType = 'primary' | 'success' | 'warning' | 'caution' | 'error';

export type LinearProgressSize = 'small' | 'medium' | 'large';

export interface LinearProgressProps {
  id?: string;
  label: string;
  helperText?: string;
  /** Omit while the total is unknown. */
  value?: number;
  valueText?: string;
  size?: LinearProgressSize;
  type?: LinearProgressType;
  showLabel?: boolean;
  showValue?: boolean;
  showHelperText?: boolean;
  /** Collapse the reserved header when showing only the rail. */
  showHeader?: boolean;
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
LinearProgress: {id, label, helperText, value, valueText, size = 'small', type = 'primary',
  showLabel = true, showValue = true, showHelperText = true, showHeader = true, className}: LinearProgressProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Header, riel y ayuda tienen anatomía fija. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [linear-progress.contract.v1.0.0.md](../../../../specs/components/linear-progress.contract.v1.0.0.md) · SHA-256 `6fc0673335dd42d7536f5fd4595084773e6df84bbde894d6e0be5b0bab2aa801`.
- [caution.amendment.v1.0.0.md](../../../../specs/foundations/caution.amendment.v1.0.0.md) · SHA-256 `7362d66d778d498eecb200c27f935c93306d2a61bcff0fc568243173e14091a1`.
- [linear-progress.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/linear-progress.contextual-usage.amendment.v1.0.0.md) · SHA-256 `50ada1d9d778cd1e92b0209142830941efc102e753b21587f83e27646d55448e`.
- [contextual-use.feedback-and-help.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.feedback-and-help.amendment.v1.0.0.md) · SHA-256 `bade873d453c8fd9e20d15951ee69ac12e2c91d19b5ce7d37da4deaaaac6a7a3`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/linear-progress.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
