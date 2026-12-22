# Stepper · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `STEPPER-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/stepper.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Orientar en una secuencia estable de varias etapas y señalar avance real.

Usar para un flujo con inicio, pasos y final. Tabs cambia de sección; Breadcrumb expresa jerarquía; Linear Progress expresa una magnitud y no sustituye las etapas.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| STEPPER-001-USE-INTENT-01 | Completar una secuencia con requisitos | Stepper + acciones del flujo | Las etapas representan avance real y conservan borradores. |
| STEPPER-001-USE-INTENT-02 | Abrir secciones independientes | Tabs | No hay un antes/después obligatorio ni completado de cada panel. |
| STEPPER-001-USE-INTENT-03 | Expresar ubicación jerárquica | Breadcrumb | El padre no es una etapa terminada. |
| STEPPER-001-USE-INTENT-04 | Mostrar porcentaje de transferencia | Linear Progress | Existe una magnitud medida; los pasos no sustituyen ese porcentaje. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| STEPPER-001-USE-PART-01 | Marca del paso | Señala checked, actual o pendiente con la receta oficial. | No usarla como botón si no existe un patrón de navegación autorizado. |
| STEPPER-001-USE-PART-02 | Title | Nombre significativo de la tarea de esa etapa. | No depender de Paso 1 para explicar qué se captura. |
| STEPPER-001-USE-PART-03 | Caption | Ayuda complementaria o detalle de contexto. | No poner requisitos críticos solo en este texto de contraste limitado. |
| STEPPER-001-USE-PART-04 | Step label | Ordinal opcional, independiente del título. | No interpretarlo como ID de ruta. |
| STEPPER-001-USE-PART-05 | Conectores y posiciones | start/middle/end organizan la secuencia en su orientación. | No añadir un conector final que prometa otra etapa. |

### Variantes, tamaños, superficie e iconos

18 variantes de paso: horizontal/vertical × checked/default/inactive × start/middle/end. La familia pública compone steps; el ejemplo de cuatro no fija cantidad. Marca de 32 px y glyph de 16. Caption y número son contenido complementario, no instrucciones críticas.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| STEPPER-001-USE-CONFIG-01 | horizontal | Pocos títulos breves que siguen legibles en el ancho disponible. | No encoger texto para conservar una sola fila. |
| STEPPER-001-USE-CONFIG-02 | vertical | Espacio lateral, ancho limitado o títulos que necesitan más lectura. | No convertir la orientación en un flujo distinto. |
| STEPPER-001-USE-CONFIG-03 | checked | Etapa anterior que el host reconoce completada. | No marcarla al recibir clic en Continuar antes de validar. |
| STEPPER-001-USE-CONFIG-04 | default | Paso actual definido por currentStep. | No colorear varios pasos como actuales. |
| STEPPER-001-USE-CONFIG-05 | inactive | Etapas posteriores que todavía no se completan. | No confundir pendiente con un control disabled que se pueda enfocar. |
| STEPPER-001-USE-CONFIG-06 | showStep=false | El ordinal no aporta y los títulos mantienen secuencia comprensible. | No retirar también la identificación del paso actual. |
| STEPPER-001-USE-CONFIG-07 | completedIcon | Swap oficial solo en checked/start y checked/middle. | No exigir el mismo swap en end cuando su receta conserva otro glyph. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| STEPPER-001-USE-COPY-01 | Paso 1 | Datos de la empresa | El título explica la tarea sin depender del ordinal. |
| STEPPER-001-USE-COPY-02 | Paso 2 | Datos fiscales | Se distingue del domicilio o de revisión. |
| STEPPER-001-USE-COPY-03 | Proceso terminado al entrar | Revisión y confirmación | La última etapa aún puede requerir una decisión explícita. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| STEPPER-001-USE-STATE-01 | Inicio | currentStep coincide con un ID y hay al menos dos pasos. | Derivar actual y posiciones desde la secuencia real. |
| STEPPER-001-USE-STATE-02 | Validar | Continuar solicita comprobar el contenido de la etapa. | Mantener el paso actual mientras haya un problema. |
| STEPPER-001-USE-STATE-03 | Avanzar | La validación permite pasar al ID siguiente. | El paso anterior queda checked y se presenta el nuevo contenido. |
| STEPPER-001-USE-STATE-04 | Regresar | Una acción externa vuelve a una etapa anterior. | Conservar datos y recalcular el estado de pasos; no simular navegación al pulsar una marca. |
| STEPPER-001-USE-STATE-05 | Finalizar | La última etapa requiere el resultado real del flujo. | No tratar la llegada al último título como persistencia exitosa. |
| STEPPER-001-USE-STATE-06 | Configuración inválida | Menos de dos pasos o currentStep inexistente hace que React no dibuje la secuencia. | Corregir datos antes de construir; no sustituirlo por un progreso decorativo. |

#### Comportamiento que ya ofrece la implementación

currentStep debe coincidir con un ID existente. Con menos de dos pasos o ID no encontrado, React no dibuja la secuencia. Los pasos anteriores quedan checked; actual default; posteriores inactive. La etiqueta no navega por sí misma. Anterior/Continuar y validación son externos.

#### Teclado, foco y acceso

Lista ordenada y aria-current=step para el actual, con estado hablado Completado/Actual/Pendiente. Caption tiene una limitación de contraste heredada; dejar lo esencial en título o contenido del paso. No añadir foco o click sin patrón de navegación autorizado.

### Patrones de producto

<a id="stepper-001-pattern-01"></a>

#### STEPPER-001-PATTERN-01 · Alta de una empresa

**Cuándo usar.** Flujo Datos de empresa, Datos fiscales, Accesos y Revisión.

**Antes de interactuar.** Crear IDs estables y títulos; definir validación, persistencia parcial y acciones Volver/Continuar del mismo tamaño.

**Interacción.** Continuar valida la sección actual. El host cambia currentStep solo cuando puede mostrar la siguiente sin perder datos.

**Resultado.** La última acción confirma el alta real y comunica el resultado; el Stepper no llama al servicio.

**Error y recuperación.** Si un dato fiscal falla, conservar etapa y respuesta; explicar la corrección junto al campo.

**Teclado y foco.** Al avanzar, orientar el foco al título o primer control pertinente; al volver conservar la captura útil.

**Evita.** Marcar checked por la mera pulsación o convertir cada marca en un Tab seleccionable.

<a id="stepper-001-pattern-02"></a>

#### STEPPER-001-PATTERN-02 · Flujo en ancho reducido

**Cuándo usar.** Los mismos pasos deben seguir comprendiéndose sin una fila de títulos comprimidos.

**Antes de interactuar.** Revisar la orientación vertical y el espacio real para contenido; mantener orden e IDs.

**Interacción.** Cambiar disposición conservando currentStep y borradores. La navegación externa sigue siendo Volver/Continuar.

**Resultado.** La persona distingue completados, actual y pendientes por texto/semántica, no solo por color.

**Error y recuperación.** Si cambia el número de pasos por una decisión real del producto, recalcular secuencia y destino sin dejar un ID actual huérfano.

**Teclado y foco.** No introducir paradas de Tab en marcas informativas; el foco sigue el contenido y las acciones.

**Evita.** Cambiar el estado o borrar etapas solo porque ya no caben en horizontal.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| STEPPER-001-USE-LAYOUT-01 | Cantidad de pasos | La lista describe la secuencia de producto; cuatro es una muestra. | No generar cuatro etapas vacías para imitar la maqueta. |
| STEPPER-001-USE-LAYOUT-02 | Altura por contenido | Títulos largos y captions pueden requerir más alto. | No recortar nombres de etapa necesarios para orientarse. |
| STEPPER-001-USE-LAYOUT-03 | Relación con formulario | Stepper orienta; las filas de campos siguen el patrón aprobado. | No usar sus conectores como separadores de campos. |
| STEPPER-001-USE-LAYOUT-04 | Cambio de orientación | Resuelve espacio, manteniendo orden, datos e ID actual. | No convertir una decisión de layout en progreso completado. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Pasos, IDs, validación, borradores, regreso, saltos permitidos, foco al cambiar y persistencia del progreso.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Requerida en su caso: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `title` | Requerida en su caso: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `caption` | Opcional: `string` | Información complementaria del paso; lo imprescindible permanece en el título o contenido principal. |
| `stepLabel` | Opcional: `string` | Etiqueta de paso, no identificador de navegación. |
| `completedIcon` | Opcional: `Icon` | Swap de icono para checked/start o middle; no cambia la lógica de completado. |
| `orientation` | Requerida en su caso: `StepperOrientation` | Orientación oficial según el espacio y la tarea; no implica rotación de iconos ni otro patrón. |
| `state` | Requerida en su caso: `StepperState` | Estado oficial descrito en la configuración de esta familia; no usar como resultado de negocio inventado. |
| `position` | Requerida en su caso: `StepperPosition` | Ubicación start/middle/end de un paso individual; normalmente la calcula Stepper. |
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `steps` | Requerida en su caso: `readonly StepperStep[]` | Secuencia estable con id y title; cantidad ilustrativa independiente del ejemplo. |
| `currentStep` | Requerida en su caso: `string` | ID del paso actual; se deriva la posición de anteriores y posteriores. |
| `showStep` | Opcional: `boolean` | Visibilidad de la etiqueta ordinal de etapas; conservar títulos y estado actual. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **7 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `stepper/color/accent` | Roles de contenido/estado/superficie. |
| `stepper/color/base` | Roles de contenido/estado/superficie. |
| `stepper/color/brand` | Roles de contenido/estado/superficie. |
| `stepper/color/caption` | Roles de contenido/estado/superficie. |
| `stepper/color/medium` | Roles de contenido/estado/superficie. |
| `stepper/color/muted` | Roles de contenido/estado/superficie. |
| `stepper/size/line-inline` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **STEPPER-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: tabs, breadcrumb, app-shell.

## Uso sin backend

Progreso orientativo de un registro de empresa. Los controles del anfitrión cambian el paso y mueven el foco al título.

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

export function StepperExample() {
  const steps = [
    {id:'company',title:'Datos de la empresa',caption:'Identificación'},
    {id:'tax',title:'Datos fiscales',caption:'Configuración'},
    {id:'access',title:'Accesos',caption:'Personas'},
    {id:'review',title:'Revisión',caption:'Confirmación'},
  ];
  const [current,setCurrent] = useState(1);
  const [orientation,setOrientation] = useState<StepperOrientation>('horizontal');
  const heading = useRef<HTMLHeadingElement>(null);
  const changedStep = useRef(false);
  useEffect(()=>{
    if (changedStep.current) heading.current?.focus();
  },[current]);
  const go = (index: number) => {
    changedStep.current = true;
    setCurrent(index);
  };
  return <div className="grid gap-4">
    <label className="flex items-center gap-2">Orientación del progreso
      <select value={orientation} onChange={event=>setOrientation(event.target.value as StepperOrientation)}>
        <option value="horizontal">Horizontal</option>
        <option value="vertical">Vertical</option>
      </select>
    </label>
    <Stepper label="Progreso del registro de empresa" steps={steps} currentStep={steps[current].id} orientation={orientation}/>
    <h3 ref={heading} tabIndex={-1}>{steps[current].title}</h3>
    <div className="flex flex-wrap gap-2">
      <Button variant="secondary" size="small" label="Volver al paso anterior" disabled={current===0} onClick={()=>go(current-1)}/>
      <Button size="small" label="Continuar registro" disabled={current===steps.length-1} onClick={()=>go(current+1)}/>
    </div>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [stepper.tsx](../../src/components/stepper.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type StepperOrientation = 'horizontal' | 'vertical';

export type StepperState = 'checked' | 'default' | 'inactive';

export type StepperPosition = 'start' | 'middle' | 'end';

export interface StepperStep {
  id: string;
  title: string;
  caption?: string;
  stepLabel?: string;
  completedIcon?: Icon;
}

export interface StepperItemProps extends Omit<StepperStep, 'id'> {
  orientation: StepperOrientation;
  state: StepperState;
  position: StepperPosition;
}

export interface StepperProps {
  label: string;
  steps: readonly StepperStep[];
  currentStep: string;
  orientation?: StepperOrientation;
  showStep?: boolean;
}

const spokenState: Record<StepperState, string> = {
  checked: 'Completado',
  default: 'Actual',
  inactive: 'Pendiente',
};
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Stepper: {label, steps, currentStep, orientation = 'horizontal', showStep = true}: StepperProps
StepperItem: {
  title, caption, stepLabel, completedIcon, orientation, state, position,
}: StepperItemProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Cada paso tiene anatomía fija. El anfitrión aporta la colección. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [stepper.contract.v1.0.0.md](../../../../specs/components/stepper.contract.v1.0.0.md) · SHA-256 `2fce41eecd7c81b815eeebfabe6c468518a70267dd6af16d74363e5d382422b6`.
- [forms.app-shell.amendment.v1.0.0.md](../../../../specs/patterns/forms.app-shell.amendment.v1.0.0.md) · SHA-256 `b7fdfdfacfff174dfb024e9bd397300aa5f48ea7fcae35977f05f3bc68b36788`.
- [tabs.local-navigation.amendment.v1.0.0.md](../../../../specs/patterns/tabs.local-navigation.amendment.v1.0.0.md) · SHA-256 `46195cdb9d425f2cef773a5b0686c1760d8a6511bb36319b085538608242e7e9`.
- [buttons.actions.amendment.v1.0.1.md](../../../../specs/patterns/buttons.actions.amendment.v1.0.1.md) · SHA-256 `7046096b361910dc684abff60a20f3b7f823a86210957bc981be2c1d92016816`.
- [stepper.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/stepper.contextual-usage.amendment.v1.0.0.md) · SHA-256 `a55aede274f8cfea62c798683f1e4aaaa389bf62587cdb81c041ed57402c9083`.
- [contextual-use.capture-and-flows.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.capture-and-flows.amendment.v1.0.0.md) · SHA-256 `7cec7b09184debe2461d0eefc2753726747e0644232d0cddf283ff29f2fd5578`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/stepper.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
