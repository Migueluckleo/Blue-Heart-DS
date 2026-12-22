# Loader · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `LOADER-001` · API local 0.1.0 · categoría estado.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/loader.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Comunicar que una operación sigue en curso cuando no hay porcentaje fiable.

Usar cerca de la región que espera. Si el avance es medible, usar Linear Progress. Dentro de Button seguir su receta de Loading para evitar indicadores redundantes.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| LOADER-001-USE-INTENT-01 | Actividad sin total fiable | Loader | Confirma que la operación sigue activa sin inventar cuánto falta. |
| LOADER-001-USE-INTENT-02 | Avance con total conocido | Linear Progress | Una magnitud medible necesita valor y contexto. |
| LOADER-001-USE-INTENT-03 | Etapas de una captura | Stepper | Representa tareas completas y pendientes, no tiempo de espera. |
| LOADER-001-USE-INTENT-04 | Cuota de IA utilizada | Chat Plan Usage | El consumo del plan no es una operación que deba terminar. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| LOADER-001-USE-PART-01 | Arco y riel | Su movimiento representa actividad, no una fracción completada. | No leer su fase como 25/50/75 por ciento. |
| LOADER-001-USE-PART-02 | Diámetro | Responde al espacio de la región que espera. | No usar uno grande para comunicar un error grave. |
| LOADER-001-USE-PART-03 | Color | Asegura lectura sobre la superficie inmediata según rol. | No elegir verde para afirmar éxito mientras sigue girando. |
| LOADER-001-USE-PART-04 | Label opcional | Aporta anuncio de estado si no existe otro anuncio equivalente. | No duplicar el aria-busy y texto de un Button que ya comunican la espera. |

### Variantes, tamaños, superficie e iconos

Seis tamaños: extra-small 16, small 20, medium 24, large 40, extra-large 64 y 2x-large 88 px. Brand sigue el tema; neutral/strong sobre claro; on-color sobre una superficie adecuada. Default API: extra-small/brand. Fases internas no son instancias públicas de producto. Propuesta: 16/20/24 px para esperas junto a controles o texto; 40 px en una región; 64/88 px en una primera carga de área amplia. Las recetas de Button u otros anfitriones tienen prioridad sobre esta elección contextual.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| LOADER-001-USE-CONFIG-01 | extra-small · 16 px | Espera integrada en una receta compacta; Button Small lo prescribe. | No reducirlo más para acomodar una celda. |
| LOADER-001-USE-CONFIG-02 | small · 20 px | Actividad junto a un control o texto; Button Medium lo prescribe. | No combinarlo con otro spinner para la misma operación. |
| LOADER-001-USE-CONFIG-03 | medium · 24 px | Actividad local visible o receta de Button Large/Toast Loading. | No sustituir el valor de un progreso medible. |
| LOADER-001-USE-CONFIG-04 | large · 40 px | Espera de una región de contenido que necesita identificarse. | No cubrir resultados útiles que pueden conservarse. |
| LOADER-001-USE-CONFIG-05 | extra-large · 64 px | Primera carga de un área amplia, con explicación de lo que se prepara. | No usar como adorno de una página vacía. |
| LOADER-001-USE-CONFIG-06 | 2x-large · 88 px | Región inicial amplia y poco densa que justifica esa escala. | No convertirlo en tamaño obligatorio para cualquier carga. |
| LOADER-001-USE-CONFIG-07 | brand / neutral / strong | Brand sigue producto; neutral/strong se eligen sobre superficies claras con lectura suficiente. | No fijar un color manual ajeno al rol. |
| LOADER-001-USE-CONFIG-08 | on-color | Actividad en un fondo que requiere el rol inverso de la receta. | No usarlo sobre blanco. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| LOADER-001-USE-COPY-01 | Cargando | Actualizando movimientos | Identifica qué región se actualizará. |
| LOADER-001-USE-COPY-02 | Espera | Preparando el reporte | Explica la actividad sin un tiempo estimado inventado. |
| LOADER-001-USE-COPY-03 | Algo falló con spinner | No pudimos actualizar; reintenta | La salida del error ya no mantiene un indicador de actividad. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| LOADER-001-USE-STATE-01 | Antes de mostrar | La fuente orienta una demora aproximada de 300 ms para evitar parpadeo. | El host decide el ciclo; el componente no retrasa su montaje por sí solo. |
| LOADER-001-USE-STATE-02 | Activo breve | La operación sigue pendiente y el contexto explica qué ocurre. | Conservar el área y evitar un anuncio nuevo por cada vuelta. |
| LOADER-001-USE-STATE-03 | Activo prolongado | Más de unos 2 s necesita texto contextual según orientación de fuente. | Nombrar qué se espera; no prometer un plazo sin datos. |
| LOADER-001-USE-STATE-04 | Éxito | El servicio terminó correctamente. | Retirar Loader y mostrar resultado, sin convertir el arco en un check inventado. |
| LOADER-001-USE-STATE-05 | Error / cancelación | La operación deja de esperar o necesita una decisión. | Retirar el movimiento y ofrecer la recuperación real del flujo. |
| LOADER-001-USE-STATE-06 | Movimiento reducido | La implementación adapta la animación a un ciclo de 1,6 s. | No afirmar que es estático ni alterar su velocidad manualmente. |

#### Comportamiento que ya ofrece la implementación

El host decide cuándo aparece y termina. La fuente orienta retrasar aproximadamente 300 ms para evitar parpadeo y acompañar esperas mayores a unos 2 s con texto. El ciclo no mide avance. Movimiento reducido conserva una animación adaptada de 1.6 s en la implementación actual.

#### Teclado, foco y acceso

No toma foco. label crea un anuncio status/polite; sin label es decorativo. Dentro de un botón ocupado, evitar un anuncio duplicado. Mantener legibilidad del arco/riel y no elegir on-color sobre blanco.

### Patrones de producto

<a id="loader-001-pattern-01"></a>

#### LOADER-001-PATTERN-01 · Actualizar un listado conservando resultados

**Cuándo usar.** Una tabla tiene resultados útiles mientras se consulta una versión nueva.

**Antes de interactuar.** Identificar la región y mantener filtros, selección válida y texto de actualización. Elegir un Loader local, no una pantalla bloqueada completa.

**Interacción.** El host inicia la petición y muestra actividad sin porcentaje. Una respuesta rápida puede evitar que llegue a mostrarse la espera.

**Resultado.** Sustituir filas al disponer del resultado y retirar Loader. Comunicar actualizado sin volver a leer toda la tabla.

**Error y recuperación.** Ante fallo, conservar datos previos identificados como tales y ofrecer Reintentar; el indicador deja de girar.

**Teclado y foco.** No mover el foco al spinner; la persona sigue en el control que inició la actualización.

**Evita.** Vaciar la pantalla, producir un anuncio por cada giro o dibujar 50 por ciento porque pasó la mitad de un temporizador.

<a id="loader-001-pattern-02"></a>

#### LOADER-001-PATTERN-02 · Guardar mediante Button

**Cuándo usar.** La persona envía una operación de formulario.

**Antes de interactuar.** Aplicar la receta Loading del propio Button; su tamaño elige Loader, no el diseñador de la pantalla.

**Interacción.** Cambiar a Guardando y bloquear duplicados. El Loader interno permanece decorativo si Button comunica ocupado.

**Resultado.** Retirar carga y comunicar guardado o siguiente paso desde el host.

**Error y recuperación.** Conservar captura y explicación ante error; reintentar solo si la operación admite repetición.

**Teclado y foco.** Mantener ubicación lógica del botón durante carga y decidir el destino de foco tras el resultado.

**Evita.** Añadir un segundo Loader con otro anuncio junto a un Button que ya expresa el mismo proceso.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| LOADER-001-USE-LAYOUT-01 | Espera local | Acercar el indicador a la región afectada y conservar su contexto. | No bloquear controles independientes. |
| LOADER-001-USE-LAYOUT-02 | Primera carga | Reservar espacio comprensible y acompañar con texto cuando se prolonga. | No dejar un área blanca sin identificar qué se prepara. |
| LOADER-001-USE-LAYOUT-03 | Superficie oscura | Usar on-color solo cuando el fondo inmediato lo requiere y la receta lo admite. | No cambiar el tema de producto para aclarar el indicador. |
| LOADER-001-USE-LAYOUT-04 | Adaptación | El tamaño proviene de la receta o del área; el movimiento no determina el layout. | No escalar con transform para fabricar otro diámetro. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Proceso real, prevención de duplicados, contenido previo útil, timeout de producto, error, cancelación y texto del estado.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `size` | Opcional: `LoaderSize` | Elegir uno de los tamaños oficiales por espacio y jerarquía del anfitrión; respetar recetas específicas. |
| `color` | Opcional: `LoaderColor` | brand, neutral, strong u on-color según fondo inmediato y receta; no representa severidad. |
| `label` | Opcional: `string` | Mensaje de proceso si este Loader es el anuncio independiente; omitirlo si el host ya anuncia la espera. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **15 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `loader/border/width-2x-large` | Geometría y separación de receta. |
| `loader/border/width-extra-large` | Geometría y separación de receta. |
| `loader/border/width-large` | Geometría y separación de receta. |
| `loader/border/width-regular` | Geometría y separación de receta. |
| `loader/color/stroke/inverse` | Roles de contenido/estado/superficie. |
| `loader/color/stroke/primary-default` | Roles de contenido/estado/superficie. |
| `loader/color/stroke/secondary` | Roles de contenido/estado/superficie. |
| `loader/color/stroke/strong` | Roles de contenido/estado/superficie. |
| `loader/color/stroke/track` | Roles de contenido/estado/superficie. |
| `loader/size/2x-large` | Geometría y separación de receta. |
| `loader/size/extra-large` | Geometría y separación de receta. |
| `loader/size/extra-small` | Geometría y separación de receta. |
| `loader/size/large` | Geometría y separación de receta. |
| `loader/size/medium` | Geometría y separación de receta. |
| `loader/size/small` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **LOADER-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: linear-progress, buttons, toast.

## Uso sin backend

Indicador indeterminado con tamaños y roles observados.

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

export function LoaderExample() {
  return (
    <div id="loader-example" className="my-4 space-y-4">
      <Loader size="small" label="Cargando archivos…"/>
      <details>
        <summary>Matriz de 24 variantes</summary>
        {loaderSizes.map(size => <div className="my-3 flex flex-wrap items-center gap-4" key={size}>
          <span className="w-28">{size}</span>
          {loaderColors.map(color => <span key={color} className={color === 'on-color' ? 'bg-slate-900 p-2 text-white' : 'p-2'}>
            <Loader size={size} color={color}/>
            <span className="ml-2">{color}</span>
          </span>)}
        </div>)}
      </details>
    </div>
  );
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [loader.tsx](../../src/components/loader.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type LoaderSize = typeof loaderSizes[number];

export type LoaderColor = typeof loaderColors[number];

export interface LoaderProps {
  size?: LoaderSize;
  color?: LoaderColor;
  /** Set when this instance provides the host's status announcement. */
  label?: string;
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Loader: {size = 'extra-small', color = 'brand', label, className}: LoaderProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Riel, arco y fases constituyen composición fija. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [loader.contract.v1.0.0.md](../../../../specs/components/loader.contract.v1.0.0.md) · SHA-256 `310efbc6fd7db7582bb95936dd16b27745bf3128225617fda9ef7fb2d373ba1a`.
- [loader.usage.amendment.v1.0.1.md](../../../../specs/components/loader.usage.amendment.v1.0.1.md) · SHA-256 `1cb971c097f7291c52c300e02403cbb8165a2ea468d68381d55d9d25b1341a45`.
- [dot-icon-button.signals-actions.amendment.v1.0.0.md](../../../../specs/patterns/dot-icon-button.signals-actions.amendment.v1.0.0.md) · SHA-256 `467f7395b693f09b9afc4d4f26acb7f0a086de04b5496bc7647be75c7d4e39e6`.
- [buttons.actions.amendment.v1.0.1.md](../../../../specs/patterns/buttons.actions.amendment.v1.0.1.md) · SHA-256 `7046096b361910dc684abff60a20f3b7f823a86210957bc981be2c1d92016816`.
- [loader.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/loader.contextual-usage.amendment.v1.0.0.md) · SHA-256 `c81dfee3671a17a5ff64cd2b2128720088ab6e4cd81f080f379b3c2a7b2b6906`.
- [contextual-use.feedback-and-help.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.feedback-and-help.amendment.v1.0.0.md) · SHA-256 `bade873d453c8fd9e20d15951ee69ac12e2c91d19b5ce7d37da4deaaaac6a7a3`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/buttons-loader.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
