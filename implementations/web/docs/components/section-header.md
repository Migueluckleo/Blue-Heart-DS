# Section Header · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `SECTION-HEADER-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/section-header.contextual-usage.amendment.v2.0.0.md#guía-semántica-normativa).

Orientar dentro de una sección y reunir su ruta, estado, acciones generales y filtros. Es un solo componente: cada parte se enciende o se apaga según el contenido real.

Usar para el contexto local de página. Header es global; una fila de tabla tiene sus propias acciones. En App Shell, los 32 px superiores vienen de Content. No repetir el título como Breadcrumb o como texto de cada filtro.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| SECTION-HEADER-001-USE-INTENT-01 | Orientar la tarea actual | Section Header | Nombra sección, contexto y controles locales relacionados. |
| SECTION-HEADER-001-USE-INTENT-02 | Identificar producto, empresa o cuenta | Header | Es contexto global y debe mantenerse separado. |
| SECTION-HEADER-001-USE-INTENT-03 | Mostrar ancestros de navegación | Breadcrumb dentro de su región | La ruta complementa el título; no lo sustituye. |
| SECTION-HEADER-001-USE-INTENT-04 | Presentar estado o vigencia de un objeto | Status para atributos; Updated para la fecha; Body si necesita detalle | No convertir Status en una fila de acciones. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| SECTION-HEADER-001-USE-PART-01 | Title | Nombre de página/sección, con headingLevel semántico. | No repetirlo en cada filtro ni elegir h1 por tamaño visual. |
| SECTION-HEADER-001-USE-PART-02 | Logo Beni opcional | Sustitución visual del título con arte sin firma 65×24. | No perder el nombre accesible title ni mostrar logo y título a la vez. |
| SECTION-HEADER-001-USE-PART-03 | Breadcrumb | Sitúa la tarea en una jerarquía real. | No inventar ancestros para decorar. |
| SECTION-HEADER-001-USE-PART-04 | Description | Explica propósito o alcance de lectura. | No repetir el título con más palabras. |
| SECTION-HEADER-001-USE-PART-05 | Status | Slot de Badges: estado o atributos vigentes de la sección. | No colocar botones ni fechas. |
| SECTION-HEADER-001-USE-PART-07 | Updated | Fecha o vigencia de los datos mostrados. | No usarlo como confirmación de guardado. |
| SECTION-HEADER-001-USE-PART-06 | General actions | Slot de acciones sobre la sección completa, junto a la fecha. | No incluir acciones de una fila ni acciones globales del producto. |
| SECTION-HEADER-001-USE-PART-08 | Inputs | Slot de filtros y controles que cambian el contenido de la sección. | No usarlo para capturar un formulario. |

### Variantes, tamaños, superficie e iconos

No hay variantes. Un componente expone diez interruptores en Figma y seis visibilidades más `logoInsteadTitle` en React. Status, General actions e Inputs son tres Slots independientes y abiertos; un Badge, dos acciones y cinco filtros son la muestra, no una cantidad fija. Los controles usan tamaño medium (40 px) y Status usa Badge small. El componente no pinta fondo: toma el del anfitrión y se separa del contenido con un borde inferior.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| SECTION-HEADER-001-USE-CONFIG-01 | Título de texto | Página reconocible por su tarea, como Comprobantes. | No usar un logo si elimina la orientación de la persona. |
| SECTION-HEADER-001-USE-CONFIG-02 | logoInsteadTitle=true · `Show logo` | Contexto Beni que pide su marca, conservando title accesible. En Figma, apaga `Show title`. | No estirar, añadir firma ni dejar ambos encendidos. |
| SECTION-HEADER-001-USE-CONFIG-03 | headingLevel=1..6 | Nivel que corresponde al árbol de contenido de la página. | No saltar niveles para simular énfasis. |
| SECTION-HEADER-001-USE-CONFIG-04 | showBreadcrumbs | Existe jerarquía útil y breadcrumbs aporta datos reales. | No encenderlo en una página de primer nivel. |
| SECTION-HEADER-001-USE-CONFIG-05 | showDescription | Hay apoyo necesario para comprender alcance o instrucciones de sección. | No esconder una restricción esencial sin alternativa. |
| SECTION-HEADER-001-USE-CONFIG-06 | showStatus | Hay un estado o atributo que cambia cómo se interpreta la sección. | No mostrar un Badge que siempre dice lo mismo. |
| SECTION-HEADER-001-USE-CONFIG-09 | showUpdated | La vigencia de los datos afecta la decisión. | No tratar una fecha de ejemplo como valor vigente. |
| SECTION-HEADER-001-USE-CONFIG-07 | showActions | Hay acciones que aplican a toda la sección. | No asumir que también controla los filtros: desde v2 es independiente. |
| SECTION-HEADER-001-USE-CONFIG-10 | showInputs | La persona necesita acotar el contenido de la sección. | No mostrar filtros sin efecto sobre el contenido. |
| SECTION-HEADER-001-USE-CONFIG-11 | `Show context row` / `Show metadata` (Figma) | Apágalos cuando su región no tenga partes visibles. React lo resuelve solo. | No dejar una fila vacía que conserve su altura. |
| SECTION-HEADER-001-USE-CONFIG-08 | Slots 0..n | Agregar, quitar y ordenar controles compatibles por tarea. | No fijar cinco filtros o dos acciones por la muestra. |

### Qué encender en cada situación

| Regla | Situación | Enciende | Apaga |
|---|---|---|---|
| SECTION-HEADER-001-USE-RECIPE-01 | Listado consultable con filtros | Todo lo que tenga datos | — |
| SECTION-HEADER-001-USE-RECIPE-02 | Detalle de un objeto | Ruta, estado, descripción, fecha y acciones | Inputs |
| SECTION-HEADER-001-USE-RECIPE-03 | Página de primer nivel con acciones | Estado, descripción, fecha y acciones | Ruta e Inputs |
| SECTION-HEADER-001-USE-RECIPE-04 | Consulta informativa sin acciones | Estado, descripción y fecha | Ruta, acciones e Inputs |
| SECTION-HEADER-001-USE-RECIPE-05 | Sección autoexplicativa con estado | Título y estado | Lo demás |
| SECTION-HEADER-001-USE-RECIPE-06 | Pantalla simple o conversación con Beni | Título o logo | Lo demás; la descripción es opcional |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| SECTION-HEADER-001-USE-COPY-01 | Lista | Comprobantes | Identifica el tipo de contenido que se consulta. |
| SECTION-HEADER-001-USE-COPY-02 | Filtros | Consulta comprobantes del periodo seleccionado | La descripción explica alcance sin repetir cada Label. |
| SECTION-HEADER-001-USE-COPY-03 | Fecha 01/01 de muestra | «Fecha de actualización: 9 nov 2026» con el dato real, o la región apagada | Evita presentar datos de maqueta como información vigente. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| SECTION-HEADER-001-USE-STATE-01 | Carga de sección | Título y alcance deben identificarse aun si faltan datos de Body. | No sustituir el nombre de sección por Cargando. |
| SECTION-HEADER-001-USE-STATE-02 | Cambio de filtros | Inputs modifica el contenido del mismo ámbito. | El host conserva valores y actualiza resultados sin cambiar el título a cada opción. |
| SECTION-HEADER-001-USE-STATE-03 | Acción local | General actions solicita una operación sobre la sección. | Definir datos afectados y distinguirla de acciones globales o de fila. |
| SECTION-HEADER-001-USE-STATE-04 | Sin estado, fecha o acciones | No existe dato pertinente que mostrar. | Retirar la región sin inventar placeholders. |
| SECTION-HEADER-001-USE-STATE-05 | Título largo | Crece por contenido y la raíz admite wrap. | No truncar el nombre indispensable ni imponer el alto de la muestra. |
| SECTION-HEADER-001-USE-STATE-06 | Error de consulta | Body/feedback local comunica el fallo y la recuperación. | No convertir todo Section Header en un estado error no existente. |

#### Comportamiento que ya ofrece la implementación

React retira la fila de contexto y la región derecha cuando no tienen partes visibles. Filtros y acciones se controlan por separado. El título crece con su contenido y la fila principal envuelve al reducir el ancho. Las medidas de 1225 px y las alturas de 57 a 204 px son referencias, no mínimos de todo producto.

#### Teclado, foco y acceso

Orden de lectura y tabulación: ruta, estado, título, descripción, fecha, acciones y filtros. Cada filtro conserva una etiqueta accesible aunque no se muestre. Status comunica con texto además de color. Con logo, title sigue nombrando el encabezado. Updated alcanza 4.76:1 sobre blanco; sobre `neutral-subtle` baja a 4.34:1.

### Patrones de producto

<a id="section-header-001-pattern-01"></a>

#### SECTION-HEADER-001-PATTERN-01 · Listado con filtros y acción principal

**Cuándo usar.** Se consulta un conjunto de comprobantes.

**Antes de interactuar.** Definir título, ruta, descripción y los filtros que de verdad afectan el listado; separar estado y fecha de filtros y acciones.

**Interacción.** La persona modifica el periodo o empresa local y el host actualiza el conjunto conservando la relación entre filtros y resultados.

**Resultado.** Una acción principal como Crear comprobante conserva jerarquía y un alcance diferente de Exportar resultados.

**Error y recuperación.** Ante fallo de consulta, mantener filtros y mostrar reintento en Body; no borrar el encabezado para presentar un spinner.

**Teclado y foco.** El orden sigue ruta, título, acciones y filtros; las acciones locales tienen nombres específicos y foco visible.

**Evita.** Repetir cuenta global, colocar botones en Status o fijar cinco campos vacíos para imitar la captura.

<a id="section-header-001-pattern-02"></a>

#### SECTION-HEADER-001-PATTERN-02 · Encabezado que debe reordenarse

**Cuándo usar.** El título y controles no caben en una sola línea al ampliar texto.

**Antes de interactuar.** Mantener el nivel de encabezado y revisar anchos mínimos de cada control; los Slots siguen siendo independientes.

**Interacción.** Permitir wrap y reorganizar el grupo preservando orden de lectura y relación con la sección.

**Resultado.** Todos los filtros y acciones siguen alcanzables; el alto crece según contenido.

**Error y recuperación.** Si faltan espacio o permisos, apagar solo la parte afectada; ocultar acciones no retira los filtros. Con muchos filtros, el anfitrión reduce la cantidad visible.

**Teclado y foco.** No reubicar el DOM de modo que Tab contradiga la lectura; no recortar anillos al envolver controles.

**Evita.** Comprimir tipografía, inventar un breakpoint de 640 px como capacidad automática o fijar el alto de una muestra.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| SECTION-HEADER-001-USE-LAYOUT-01 | Título y jerarquía | HeadingLevel describe la estructura, no la apariencia. | No duplicar h1 dentro de una sección secundaria. |
| SECTION-HEADER-001-USE-LAYOUT-02 | Filas y wrap | El contenido decide alto; mantener controles relacionados próximos. | No convertir las medidas de referencia en mínimos universales. |
| SECTION-HEADER-001-USE-LAYOUT-03 | Filtros y acciones | Conservar separación por propósito sin mezclar información y operación. | No alinear una CTA con ayuda de otro campo por accidente. |
| SECTION-HEADER-001-USE-LAYOUT-04 | Superficie | Colocarlo sobre blanco para conservar el contraste de la fecha. | No añadirle un fondo ni radio propios. |
| SECTION-HEADER-001-USE-LAYOUT-07 | Separación superior | El anfitrión aporta los 32 px entre Header y Section Header; el componente aporta 0. | No sumar otro espacio arriba dentro de App Shell. |
| SECTION-HEADER-001-USE-LAYOUT-06 | Borde inferior | Separa el encabezado del contenido que sigue. | No agregar otro divisor inmediatamente debajo. |
| SECTION-HEADER-001-USE-LAYOUT-05 | Cuatro temas | Las familias hijas heredan el tema del producto. | No elegir un tema distinto para resaltar un filtro. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Título, ruta, estado, fecha, filtros, orden, cantidad, efectos y composición en espacios estrechos.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `title` | Requerida en su caso: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `logoInsteadTitle` | Opcional: `boolean` | Sustituye visualmente el título por Beni sin firma; title sigue siendo su nombre accesible. |
| `headingLevel` | Opcional: `1 \| 2 \| 3 \| 4 \| 5 \| 6` | Nivel semántico 1-6 según la página, no según tamaño visual. |
| `description` | Opcional: `string` | Explica alcance o siguiente paso pertinente; no reemplaza la etiqueta del control. |
| `breadcrumbs` | Opcional: `ReactNode` | Ruta jerárquica real, independiente de las acciones y metadatos de la sección. |
| `status` | Opcional: `ReactNode` | Slot de Badges con estado o atributos; sin controles interactivos. |
| `updated` | Opcional: `ReactNode` | Fecha o vigencia de los datos; admite `<time>`. |
| `inputs` | Opcional: `ReactNode` | Slot independiente para controles que cambian el contenido de la sección. |
| `actions` | Opcional: `ReactNode` | Slot de acciones locales; conservar jerarquía y efectos claros. |
| `showBreadcrumbs` | Opcional: `boolean` | Visibilidad de la ruta; conservar título local y orientación suficiente. |
| `showDescription` | Opcional: `boolean` | Visibilidad de la descripción de apoyo; no ocultar información esencial para comprender la tarea. |
| `showStatus` | Opcional: `boolean` | Visibilidad del estado. |
| `showUpdated` | Opcional: `boolean` | Visibilidad de la fecha de actualización. |
| `showActions` | Opcional: `boolean` | Visibilidad de las acciones generales; no afecta a los filtros. |
| `showInputs` | Opcional: `boolean` | Visibilidad de los filtros; no afecta a las acciones. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

La familia consume **20 tokens propios**. Los controles insertados conservan los tokens de su familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `section-header/border/width` | Geometría y separación de receta. |
| `section-header/color/stroke/default` | Roles de contenido/estado/superficie. |
| `section-header/color/text/metadata-default` | Roles de contenido/estado/superficie. |
| `section-header/color/text/primary-default` | Roles de contenido/estado/superficie. |
| `section-header/font/body-size` | Escala y tipografía de receta. |
| `section-header/font/body-style` | Escala y tipografía de receta. |
| `section-header/font/family` | Escala y tipografía de receta. |
| `section-header/font/letter-spacing` | Escala y tipografía de receta. |
| `section-header/font/title-size` | Escala y tipografía de receta. |
| `section-header/font/title-style` | Escala y tipografía de receta. |
| `section-header/radius/container` | Geometría y separación de receta. |
| `section-header/size/content-min-width` | Geometría y separación de receta. |
| `section-header/size/metadata-width` | Geometría y separación de receta. |
| `section-header/size/title-max-width` | Geometría y separación de receta. |
| `section-header/spacing/container-padding` | Geometría y separación de receta. |
| `section-header/spacing/content-wrap-gap` | Geometría y separación de receta. |
| `section-header/spacing/heading-gap` | Geometría y separación de receta. |
| `section-header/spacing/metadata-gap` | Geometría y separación de receta. |
| `section-header/spacing/none` | Geometría y separación de receta. |
| `section-header/spacing/section-gap` | Geometría y separación de receta. |

`section-header/color/bg/default` se conserva en el inventario sin consumidores: el componente ya no pinta fondo.

### Registro para Autocontenida y Portable

Resolver familia **SECTION-HEADER-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: app-shell, header, breadcrumb, input.

## Uso sin backend

Un solo componente con partes que se encienden o apagan. Selecciona el nivel del título según la página y pasa solo el contenido real: `status` para Badges, `updated` para la fecha, `actions` para acciones generales e `inputs` para filtros. Las regiones sin partes visibles se retiran solas. `logoInsteadTitle` muestra el logo de Beni y `title` conserva el nombre accesible.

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

export function SectionHeaderExample() {
  const [message, setMessage] = useState('');
  const [on, setOn] = useState({logo:false, breadcrumbs:true, status:true, description:true, updated:true, actions:true, inputs:true});
  const labels: Record<keyof typeof on, string> = {logo:'Mostrar el logo en lugar del título', breadcrumbs:'Ruta', status:'Estado',
    description:'Descripción', updated:'Actualización', actions:'Acciones generales', inputs:'Filtros'};
  const updated = <>Fecha de actualización: <time dateTime="2026-11-09">9 nov 2026</time></>;
  return <div className="my-4 space-y-4">
    <fieldset className="flex flex-wrap gap-4">
      <legend>Atributos de encendido y apagado</legend>
      {(Object.keys(on) as (keyof typeof on)[]).map(name => <label key={name} className="flex items-center gap-2">
        <input type="checkbox" checked={on[name]} onChange={event => setOn(value => ({...value,[name]:event.target.checked}))}/>
        {labels[name]}
      </label>)}
    </fieldset>
    <SectionHeader className="max-w-[1225px]" title={on.logo ? "Beni" : "Comprobantes"} headingLevel={3} logoInsteadTitle={on.logo}
      showBreadcrumbs={on.breadcrumbs} showStatus={on.status} showDescription={on.description}
      showUpdated={on.updated} showActions={on.actions} showInputs={on.inputs}
      description="Consulta los comprobantes registrados y ajusta los filtros del listado."
      breadcrumbs={<Breadcrumb ancestors={[{label:'Inicio',href:'#demo-section-start'}]} current="Comprobantes"/>}
      status={<Badge type="success" size="small" label="Actualizado"/>}
      updated={updated}
      actions={<>
        <IconButton label="Configurar listado" variant="secondary" size="medium" icon={GearIcon}
          onClick={()=>setMessage('Configuración del listado abierta.')}/>
        <Button size="medium" label="Crear comprobante" onClick={()=>setMessage('Creación de muestra iniciada.')}/>
      </>}
      inputs={['Periodo','Empresa','Tipo','Moneda','Ejercicio'].map(label =>
        <Input key={label} size="medium" label={label} placeholder={label} showLabel={false} showHelper={false} required={false}/>)}/>
    <p id="demo-section-action-status" role="status">{message}</p>
    <div id="demo-section-start" className="max-w-[640px]">
      <SectionHeader title="Comprobantes recientes" headingLevel={3} updated={updated}
        status={<><Badge type="success" size="small" label="Conciliado"/><Badge type="subtle" size="small" label="MXN"/></>}
        description="Revisa los registros del periodo seleccionado."
        actions={<Button size="medium" label="Consultar periodo" onClick={()=>setMessage('Consulta de muestra ejecutada.')}/>}
        inputs={<Input size="medium" label="Periodo reciente" placeholder="Periodo" showLabel={false} showHelper={false} required={false}/>}/>
    </div>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [section-header.tsx](../../src/components/section-header.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface SectionHeaderProps {
  title: string;
  logoInsteadTitle?: boolean;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  description?: string;
  breadcrumbs?: ReactNode;
  status?: ReactNode;
  updated?: ReactNode;
  actions?: ReactNode;
  inputs?: ReactNode;
  showBreadcrumbs?: boolean;
  showStatus?: boolean;
  showDescription?: boolean;
  showUpdated?: boolean;
  showActions?: boolean;
  showInputs?: boolean;
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
SectionHeader: {title, headingLevel = 2, logoInsteadTitle = false, description, breadcrumbs, status, updated, actions, inputs,
  showBreadcrumbs = true, showStatus = true, showDescription = true, showUpdated = true, showActions = true, showInputs = true,
  className}: SectionHeaderProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Status, General actions e Inputs admiten listas abiertas e independientes. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [section-header.contract.v2.0.0.md](../../../../specs/components/section-header.contract.v2.0.0.md) · SHA-256 `c3beca5e6c72690fc760bd4aafd608ac1d2c3fcb049562d2b844e321a519e461`.
- [forms.app-shell.amendment.v1.0.0.md](../../../../specs/patterns/forms.app-shell.amendment.v1.0.0.md) · SHA-256 `b7fdfdfacfff174dfb024e9bd397300aa5f48ea7fcae35977f05f3bc68b36788`.
- [tabs.local-navigation.amendment.v1.0.0.md](../../../../specs/patterns/tabs.local-navigation.amendment.v1.0.0.md) · SHA-256 `46195cdb9d425f2cef773a5b0686c1760d8a6511bb36319b085538608242e7e9`.
- [tables-pagination-selection.amendment.v1.0.0.md](../../../../specs/patterns/tables-pagination-selection.amendment.v1.0.0.md) · SHA-256 `e72825cdddb887203fb061fb09c14847a39c08ed2c0ff9f26bcc1b5fe0558326`.
- [section-header.contextual-usage.amendment.v2.0.0.md](../../../../specs/components/section-header.contextual-usage.amendment.v2.0.0.md) · SHA-256 `bb92f592e49caabca934dfc2083c08a93fe2723989f06446993d368807748fb1`.
- [contextual-use.structure-and-navigation.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md) · SHA-256 `d6ee868dfe1c64c73dffe03260cf65674405c2bfd0e5c356b1903c84ace90773`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/section-header.v2.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
