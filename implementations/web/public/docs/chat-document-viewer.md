# Chat Document Viewer · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHAT-DOCUMENT-VIEWER-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chat-document-viewer.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Dar espacio de lectura a un documento entregado durante una conversación.

Usar junto a Chat cuando el resultado necesita ampliarse. Conversation Response Preview solo lo referencia de forma informativa dentro de la respuesta; el visor aloja el contenido real del host.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-DOCUMENT-VIEWER-001-USE-INTENT-01 | Leer un documento entregado en conversación | Chat Document Viewer | Aloja contenido real en preview/children y acciones separadas. |
| CHAT-DOCUMENT-VIEWER-001-USE-INTENT-02 | Referenciar un resultado dentro de la respuesta | Conversation Response Preview | Es informativo y no sustituye una región amplia de lectura. |
| CHAT-DOCUMENT-VIEWER-001-USE-INTENT-03 | Elegir un archivo local | File Upload | La dirección del flujo y la fase del documento son diferentes. |
| CHAT-DOCUMENT-VIEWER-001-USE-INTENT-04 | Representar una página global | Body de App Shell | El visor conserva relación con una conversación y su resultado. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-DOCUMENT-VIEWER-001-USE-PART-01 | Title | Identifica el documento y mantiene headingLevel coherente. | No usar Documento para todos los resultados. |
| CHAT-DOCUMENT-VIEWER-001-USE-PART-02 | Description | Explica alcance o limitación necesaria de la lectura. | No confundir una nota de muestra con una condición de negocio. |
| CHAT-DOCUMENT-VIEWER-001-USE-PART-03 | Actions | Slot abierto para toolbar estándar o un reemplazo explícito. | No mezclar controles con el texto de preview sin relación. |
| CHAT-DOCUMENT-VIEWER-001-USE-PART-04 | Preview / children | Contenido semántico de documento que aporta el host. | No asumir que el contenedor incluye un lector PDF/Office. |
| CHAT-DOCUMENT-VIEWER-001-USE-PART-05 | Descargar | Button Secondary Medium con efecto real del host. | No recuperar el Text histórico ni anunciar una descarga por expandir. |
| CHAT-DOCUMENT-VIEWER-001-USE-PART-06 | Expandir / Cerrar | Icon Button Ghost Medium con estado y retorno del host. | No asociar Cerrar a borrar el documento o cancelar la conversación. |

### Variantes, tamaños, superficie e iconos

Un maestro con Title/Description y Slots actions/preview. Toolbar estándar: Descargar Secondary Medium, Expandir y Cerrar Ghost Medium. La receta actual sustituye Text histórico. actions omitido conserva toolbar; null vacío; contenido propio lo reemplaza. No hay variantes por formato de archivo.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-01 | actions omitido | Mantiene toolbar estándar. | No duplicarla con otro grupo de acciones externo. |
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-02 | actions=null | Vacía de forma intencional ese Slot. | No esperar que reaparezcan defaults. |
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-03 | actions propio | Reemplaza el grupo, conservando jerarquía y efectos claros. | No afirmar que sus hijos se estiran automáticamente. |
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-04 | expanded=false | Preview junto al contexto de conversación según App Shell. | No desmontar el Chat para mostrarlo. |
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-05 | expanded=true | El host amplía la región y conserva Chat montado hidden/inert según shell. | No dar Tab al contenido oculto. |
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-06 | Callbacks ausentes | El control estándar correspondiente queda disabled. | No presentar Descarga como operativa sin archivo/servicio. |
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-07 | downloadLabel | Debe corresponder al formato real ofrecido. | No copiar XLS si el archivo es PDF. |
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-08 | headingLevel | Jerarquía real del documento dentro de la pantalla. | No elegirlo por tamaño tipográfico. |
| CHAT-DOCUMENT-VIEWER-001-USE-CONFIG-09 | Formato del contenido | El host integra el renderer y los permisos que necesita. | No inventar variantes Viewer/PDF, Viewer/CSV o un parser público nuevo. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-DOCUMENT-VIEWER-001-USE-COPY-01 | Documento | Distribución de facturas del periodo | La persona reconoce qué resultado está leyendo. |
| CHAT-DOCUMENT-VIEWER-001-USE-COPY-02 | Descargar XLS de muestra | Descargar PDF, si ese es el formato real | La etiqueta coincide con lo que se entrega. |
| CHAT-DOCUMENT-VIEWER-001-USE-COPY-03 | Cerrar todo | Cerrar documento | Distingue retirar el visor de borrar conversación o archivo. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-DOCUMENT-VIEWER-001-USE-STATE-01 | Documento disponible | El host aporta título y contenido real. | No presentar una tabla ficticia como archivo generado. |
| CHAT-DOCUMENT-VIEWER-001-USE-STATE-02 | Preparación / error de contenido | Son estados del host dentro de la región de lectura. | Conservar explicación y recuperación sin atribuir parser al visor. |
| CHAT-DOCUMENT-VIEWER-001-USE-STATE-03 | Descargar solicitado | onDownload ejecuta la lógica del archivo. | No confirmar éxito por la llamada local. |
| CHAT-DOCUMENT-VIEWER-001-USE-STATE-04 | Expandir / restaurar | onExpand cambia el estado controlado del layout. | Web puede mostrar Restaurar/selected; no acredita reacción Figma implementada. |
| CHAT-DOCUMENT-VIEWER-001-USE-STATE-05 | Cerrar | onClose retira el visor según el host. | Mantener conversación y documento almacenado según política real. |
| CHAT-DOCUMENT-VIEWER-001-USE-STATE-06 | Cambio de acciones | Solo reemplaza la región de controles. | No perder contenido ni su scroll por cambiar toolbar. |

#### Comportamiento que ya ofrece la implementación

Callbacks ausentes deshabilitan los controles estándar. Expanded es controlado: web puede usar Restaurar/selected; no acredita una reacción Figma de expansión. Cerrar/expandir no generan ni descargan archivos. Cambiar actions conserva el contenido del documento.

#### Teclado, foco y acceso

Sección y región preview con nombre, headings correctos y controles iconográficos con label. El host gestiona foco al cerrar/restaurar y conserva el borrador. El contenedor no incorpora lector PDF/Office por tener un Slot.

### Patrones de producto

<a id="chat-document-viewer-001-pattern-01"></a>

#### CHAT-DOCUMENT-VIEWER-001-PATTERN-01 · Leer y descargar una tabla entregada

**Cuándo usar.** Una respuesta generó un documento con datos del periodo.

**Antes de interactuar.** Aportar título, descripción necesaria, contenido real y un onDownload que tenga archivo/formato/permisos definidos.

**Interacción.** El visor presenta preview y toolbar estándar: Descargar Secondary Medium, Expandir y Cerrar Ghost Medium.

**Resultado.** La descarga procede del host y no altera por sí sola el documento ni la conversación.

**Error y recuperación.** Si no se puede descargar, explicar el fallo y permitir reintento válido conservando lectura y contexto.

**Teclado y foco.** Los controles tienen nombres y foco; la tabla o renderer interno aporta semántica propia y acceso a su contenido.

**Evita.** Copiar XLS de la muestra cuando se entrega otro formato, dibujar una tabla como prueba de archivo real o atribuir lectura PDF al contenedor.

<a id="chat-document-viewer-001-pattern-02"></a>

#### CHAT-DOCUMENT-VIEWER-001-PATTERN-02 · Ampliar y volver sin perder borrador

**Cuándo usar.** La persona necesita más ancho para revisar un resultado durante una conversación.

**Antes de interactuar.** Usar la región documentPreview de App Shell y mantener expanded en el host junto a historial y borrador.

**Interacción.** Expandir oculta/inactiva Chat manteniéndolo montado; el visor ocupa el espacio previsto y ofrece Restaurar/Cerrar con efecto real.

**Resultado.** Restaurar recupera el contexto y el borrador; cerrar retira preview sin eliminar mensajes o archivos por implicación.

**Error y recuperación.** Un fallo del contenido deja una vía de cerrar/restaurar y no borra la consulta que lo produjo.

**Teclado y foco.** Llevar foco al contexto ampliado cuando corresponde; al restaurar/cerrar volver al disparador o destino lógico que siga presente.

**Evita.** Desmontar Composer, dejar foco en Chat hidden/inert o considerar que Cerrar ejecuta una operación de borrado.

<a id="chat-document-viewer-001-pattern-03"></a>

#### CHAT-DOCUMENT-VIEWER-001-PATTERN-03 · Acciones específicas del documento

**Cuándo usar.** El documento necesita operaciones distintas de la toolbar estándar.

**Antes de interactuar.** Decidir si actions se omite, se vacía con null o se reemplaza por controles compatibles; no mezclar ambos grupos sin motivo.

**Interacción.** El grupo propio mantiene nombres, jerarquía, disponibilidad y callbacks reales, separado de preview.

**Resultado.** Cambiar las acciones no destruye el contenido ni redefine su tipo de documento.

**Error y recuperación.** Conservar una salida y recuperación comprensibles aunque una operación propia falle.

**Teclado y foco.** Los controles siguen en orden de lectura y el host gestiona diálogos externos y retorno.

**Evita.** Esperar defaults con actions=null, introducir botones sin efecto o inventar un Slot por cada formato.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-DOCUMENT-VIEWER-001-USE-LAYOUT-01 | Dos regiones | Actions y preview conservan independencia; el contenido puede requerir scroll propio. | No fijar alto a la tabla de ejemplo. |
| CHAT-DOCUMENT-VIEWER-001-USE-LAYOUT-02 | Ancho ampliado | El documento aprovecha espacio sin distorsionar las familias que contiene. | No escalar toda la UI como una imagen para que quepa. |
| CHAT-DOCUMENT-VIEWER-001-USE-LAYOUT-03 | Foco y cierre | Conservar salida alcanzable y retorno lógico incluso con contenido largo. | No dejar Cerrar fuera de una región inaccesible. |
| CHAT-DOCUMENT-VIEWER-001-USE-LAYOUT-04 | Jerarquía | Title y descripción orientan antes de datos; acciones corresponden al resultado actual. | No mostrar una toolbar de otro documento. |
| CHAT-DOCUMENT-VIEWER-001-USE-LAYOUT-05 | Figma/web | Documentar expansión web observada sin afirmar una reacción de Figma no comprobada. | No normalizar diferencias de plataforma como cambios aprobados. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Documento real, archivo/formato/permisos, descarga, abrir/cerrar/expandir, foco y contenido semántico con su scroll.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `title` | Requerida en su caso: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `description` | Opcional: `string` | Explica alcance o siguiente paso pertinente; no reemplaza la etiqueta del control. |
| `children` | Opcional: `ReactNode` | Slot preview con contenido propio; estira el ancho de los hijos y conserva su semántica/scroll. |
| `actions` | Opcional: `ReactNode` | Slot de controles: undefined estándar, null vacío o reemplazo completo. No estira automáticamente cada hijo. |
| `downloadLabel` | Opcional: `string` | Debe corresponder al formato realmente ofrecido, no necesariamente xls. |
| `expandLabel` | Opcional: `string` | Nombre del control de expandir/restaurar; default cambia con expanded. |
| `closeLabel` | Opcional: `string` | Nombre del cierre del documento, no de la conversación. |
| `expanded` | Opcional: `boolean` | Estado del layout controlado por el host; no abre un modal automáticamente. |
| `onDownload` | Opcional: `() => void` | Solicita descargar el archivo real; sin callback el estándar está disabled. |
| `onExpand` | Opcional: `() => void` | Solicita expandir/restaurar; el host conserva Chat y foco. |
| `onClose` | Opcional: `() => void` | Solicita retirar el visor; el host resuelve retorno a un control disponible. |
| `headingLevel` | Opcional: `2 \| 3 \| 4` | Nivel de encabezado según la jerarquía real, no según tamaño visual. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **17 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `app-shell/size/conversation-chat` | Geometría y separación de receta. |
| `chat-document-viewer/color/bg/surface` | Roles de contenido/estado/superficie. |
| `chat-document-viewer/color/text/description` | Roles de contenido/estado/superficie. |
| `chat-document-viewer/color/text/title` | Roles de contenido/estado/superficie. |
| `chat-document-viewer/font/description/size` | Escala y tipografía de receta. |
| `chat-document-viewer/font/description/tracking` | Escala y tipografía de receta. |
| `chat-document-viewer/font/description/weight` | Escala y tipografía de receta. |
| `chat-document-viewer/font/family` | Escala y tipografía de receta. |
| `chat-document-viewer/font/title/size` | Escala y tipografía de receta. |
| `chat-document-viewer/font/title/tracking` | Escala y tipografía de receta. |
| `chat-document-viewer/font/title/weight` | Escala y tipografía de receta. |
| `chat-document-viewer/radius/container` | Geometría y separación de receta. |
| `chat-document-viewer/spacing/header` | Geometría y separación de receta. |
| `chat-document-viewer/spacing/none` | Geometría y separación de receta. |
| `chat-document-viewer/spacing/preview` | Geometría y separación de receta. |
| `chat-document-viewer/spacing/section` | Geometría y separación de receta. |
| `chat-document-viewer/spacing/toolbar` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **CHAT-DOCUMENT-VIEWER-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: app-shell, conversation-response, chat.

## Uso sin backend

actions reemplaza el toolbar predeterminado; undefined conserva Descargar Secondary y Expandir/Cerrar Ghost medium, null lo deja vacío. children conserva preview. El anfitrión define handlers, nombres accesibles y foco de las acciones suministradas.

```tsx
'use client';

import { useRef, useState } from 'react';
import { DownloadSimpleIcon } from '@phosphor-icons/react/dist/csr/DownloadSimple';
import { GearIcon } from '@phosphor-icons/react/dist/csr/Gear';
import { FileTextIcon } from '@phosphor-icons/react/dist/csr/FileText';
import { ChatDocumentViewer, IconButton, Search, Table, TableCell, Tabs } from '@/index';

export const deliveredDocumentTitle = 'Distribución de facturas de personas físicas con IVA retenido en marzo 2025';
export const deliveredDocumentDescription = 'Los datos mostrados son solo informativos. Si quieres conocer toda la relación de elementos descarga el xls.';
const invoices = [11600, 5800, 7250, 8900, 10450, 6200, 9000, 12500].map((amount, index) => ({
  id: index, date: `${String(30 + index > 30 ? index : 30).padStart(2, '0')}/${index ? '07' : '06'}/2025`,
  rfc: 'EIRK950324JC3', name: 'Rodrigo Matamoros Medina', amount,
}));

/** Example content only: this composition is not a library export or a document renderer. */
export function DeliveredDocumentPreview({onAction}: {onAction: (message: string) => void}) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('issued');
  const [size, setSize] = useState(20);
  const rows = invoices.filter(row => `${row.date} ${row.rfc} ${row.name}`.toLocaleLowerCase('es').includes(search.toLocaleLowerCase('es')));
  const table = <Table label={`Facturas ficticias ${selected === 'issued' ? 'emitidas' : 'recibidas'}`}
    stickyActions columnWidths={[120, 140, 226, 144, 94]} viewportHeight={360}
    pagination={{currentPage: 1, totalPages: 1, totalRecords: rows.length, pageSize: size, onPageChange: () => {},
      rows: {value: size, options: [10,20,50], onChange: setSize}}}>
    <thead><tr>{['Fecha', 'RFC', 'Nombre', 'Total', 'Acciones'].map(label =>
      <TableCell key={label} item="header" label={label} showVerticalDivider/>)}</tr></thead>
    <tbody>{rows.map(row => <tr key={row.id}>
      <TableCell label={row.date}/><TableCell label={row.rfc}/><TableCell label={row.name}/>
      <TableCell label={new Intl.NumberFormat('es-MX', {style:'currency',currency:'MXN'}).format(row.amount)}/>
      <TableCell><IconButton variant="ghost" size="small" label={`Ver factura ficticia ${row.id + 1}`}
        icon={FileTextIcon} onClick={() => onAction(`Consultar factura ficticia ${row.id + 1}`)}/></TableCell>
    </tr>)}</tbody>
  </Table>;
  return <>
    <div className="bh-delivered-document-toolbar">
      <Search size="large" label="Buscar facturas del documento" placeholder="Buscar por nombre, UUID y RFC" value={search} onValueChange={setSearch}/>
      <IconButton variant="ghost" size="large" label="Configurar vista del documento" icon={GearIcon}
        onClick={() => onAction('Solicitud local: configurar vista')}/>
      <IconButton variant="primary" size="large" label="Solicitar descarga de la tabla" icon={DownloadSimpleIcon}
        onClick={() => onAction('El anfitrión recibe la solicitud de descarga; la demo no genera archivos.')}/>
    </div>
    <div className="bh-delivered-document-visualization">
      <h3>Visualización</h3>
      <Tabs label="Tipo de comprobantes" type="pill" selectedId={selected} onSelectionChange={setSelected}
        items={[{id:'issued',label:'CFDIs Emitidos',panel:table},{id:'received',label:'CFDIs Recibidos',panel:table}]}/>
    </div>
  </>;
}

export function ChatDocumentViewerExample() {
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [showDescription, setShowDescription] = useState(true);
  const [content, setContent] = useState('table');
  const [actionsMode, setActionsMode] = useState('default');
  const [actionsEnabled, setActionsEnabled] = useState(true);
  const [action, setAction] = useState('Datos ficticios. Las acciones de descarga se delegan al anfitrión.');
  const reopen = useRef<HTMLButtonElement>(null);
  const actionIds = Array.from({length: actionsMode === 'many' ? 12 : 5}, (_, index) => index + 1);
  if (actionsMode === 'reversed') actionIds.reverse();
  const customActions = actionsMode === 'default' ? undefined : actionsMode === 'empty' ? null
    : actionsMode === 'single' ? <IconButton variant="ghost" size="medium" label="Consultar documento de muestra"
      icon={FileTextIcon} onClick={() => setAction('Consulta local del documento de muestra.')}/>
    : <div className="bh-document-viewer-toolbar">
      {actionIds.map(id => <IconButton key={id} variant="ghost" size="medium" label={`Acción de muestra ${id}`}
        icon={FileTextIcon} onClick={() => setAction(`Solicitud local de acción de muestra ${id}.`)}/>)}
    </div>;
  return <div className="grid gap-4">
    <div className="flex flex-wrap items-center gap-4">
      <label><input type="checkbox" checked={showDescription}
        onChange={event => setShowDescription(event.currentTarget.checked)}/> Mostrar descripción del documento</label>
      <label>Contenido del preview <select value={content} onChange={event => setContent(event.currentTarget.value)}>
        <option value="table">Tabla</option><option value="empty">Vacío</option>
        <option value="single">Un bloque</option><option value="multiple">Varios bloques</option>
      </select></label>
      <label><input type="checkbox" checked={actionsEnabled}
        onChange={event => setActionsEnabled(event.currentTarget.checked)}/> Acciones predeterminadas habilitadas</label>
      <label>Contenido de actions <select value={actionsMode} onChange={event => setActionsMode(event.currentTarget.value)}>
        <option value="default">Predeterminado</option><option value="empty">Vacío</option>
        <option value="single">Una acción</option><option value="multiple">Cinco acciones</option>
        <option value="reversed">Cinco en orden inverso</option><option value="many">Doce acciones</option>
      </select></label>
    </div>
    <button ref={reopen} type="button" className="bh-document-reopen" aria-expanded={open}
      onClick={() => {setOpen(true); setExpanded(false);}}>Abrir documento entregado</button>
    {open && <div className="bh-document-viewer-example" data-expanded={expanded}>
      <ChatDocumentViewer title={deliveredDocumentTitle} description={showDescription ? deliveredDocumentDescription : undefined} expanded={expanded}
        actions={customActions}
        onDownload={actionsEnabled ? () => setAction('El anfitrión recibe la solicitud de descarga; la demo no genera archivos.') : undefined}
        onExpand={actionsEnabled ? () => setExpanded(value => !value) : undefined}
        onClose={actionsEnabled ? () => {setOpen(false); reopen.current?.focus();} : undefined}>
        {content === 'table' ? <DeliveredDocumentPreview onAction={setAction}/>
          : content === 'empty' ? null : Array.from({length:content === 'single' ? 1 : 3},(_,index) =>
            <p key={index} className="bh-body-description" data-preview-block>Bloque de documento de muestra {index + 1}</p>)}
      </ChatDocumentViewer>
    </div>}
    <p role="status">{action}</p>
  </div>;
}
```

Ejemplo compilado en [examples/chat-document-viewer.tsx](../../src/examples/chat-document-viewer.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [chat-document-viewer.tsx](../../src/components/chat-document-viewer.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ChatDocumentViewerProps {
  title: string;
  description?: string;
  children?: ReactNode;
  /** Replaces the default toolbar. Omit for defaults; null leaves the Slot empty. */
  actions?: ReactNode;
  downloadLabel?: string;
  expandLabel?: string;
  closeLabel?: string;
  expanded?: boolean;
  onDownload?: () => void;
  onExpand?: () => void;
  onClose?: () => void;
  headingLevel?: 2 | 3 | 4;
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ChatDocumentViewer: {title, description, children, actions, downloadLabel = 'Descargar xls',
  expandLabel, closeLabel = 'Cerrar', expanded = false, onDownload, onExpand, onClose,
  headingLevel = 2, className}: ChatDocumentViewerProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Figma: actions#519:0 y preview#430:0 nativos. React: actions y children; contenido reemplazable y cantidades/orden editables. Un toolbar FILL reproduce la alineación al final; un hijo directo no se estira. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [chat-document-viewer.contract.v1.0.0.md](../../../../specs/components/chat-document-viewer.contract.v1.0.0.md) · SHA-256 `9c55f655d521dbeaec4e2f88f282d488b290b8b4be8fca99047da95c6cc1679e`.
- [chat-document-viewer.actions.amendment.v1.0.0.md](../../../../specs/components/chat-document-viewer.actions.amendment.v1.0.0.md) · SHA-256 `a5a405c4225fec149becfdf226ccf7e52331be39a161430de9e2dca644735f8a`.
- [chat-document-viewer.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/chat-document-viewer.contextual-usage.amendment.v1.0.0.md) · SHA-256 `7d74b3a07b59de679b98eba8f32cc5eb729bf399e37ee5639d0f24bd59129a79`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/chat-document-viewer.actions.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
