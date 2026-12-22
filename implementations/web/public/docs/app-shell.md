# App Shell · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `APP-SHELL-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/app-shell.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Dar una estructura estable a la navegación global y al contenido de una pantalla de escritorio.

Usar como marco de las pantallas de producto. Grid para módulos alineados; flex para un flujo predominante; conversation para Chat; conversation-preview para Chat y documento entregado.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| APP-SHELL-001-USE-INTENT-01 | Pantalla de trabajo del producto | App Shell | Mantiene identidad y navegación global mientras organiza el contenido de la tarea. |
| APP-SHELL-001-USE-INTENT-02 | Encabezar una sección dentro de la pantalla | Section Header | No hace falta un segundo shell ni repetir cuenta y empresa. |
| APP-SHELL-001-USE-INTENT-03 | Formulario simple o complejo | Body flex/grid más patrón de formularios | La cantidad de campos por fila se decide por relación y lectura, no por tracks del shell. |
| APP-SHELL-001-USE-INTENT-04 | Conversación con resultado ampliable | conversation-preview | Separa conversación, documento y lateral sin desmontar el borrador. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| APP-SHELL-001-USE-PART-01 | Header | Identidad de producto, versión, acciones globales, empresa y cuenta. | No mover acciones de fila al nivel global. |
| APP-SHELL-001-USE-PART-02 | Content | Contiene Sidebar y Main; aporta la separación de 32 px una vez. | No duplicar ese espacio en Header y Body. |
| APP-SHELL-001-USE-PART-03 | Sidebar | Destinos globales de la plataforma. | No sustituirlo por el lateral de conversaciones. |
| APP-SHELL-001-USE-PART-04 | Main y Section Header | Orientan el contenido local y su jerarquía de encabezados. | No anidar un main dentro de otro main existente. |
| APP-SHELL-001-USE-PART-05 | Body | Slot abierto para trabajo de producto. | No fijar las tarjetas de muestra como anatomía obligatoria. |
| APP-SHELL-001-USE-PART-06 | Right sidebar / Document preview | Herramientas de conversación y documento entregado en regiones distintas. | No superponerlos al borrador ni usar un solo Slot para todo. |

### Variantes, tamaños, superficie e iconos

Ocho variantes nativas: menú collapsed/expanded con cuatro layouts. Grid tiene cuatro tracks y spans 4, 1+1+1+1, 2+2 y 3+1. Es una rejilla de módulos, no autorización para cuatro inputs por fila. Referencia 1440×1024; no fija alturas de producto. Header conserva su padding 32/32/0 y Content aporta 32 px una sola vez.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| APP-SHELL-001-USE-CONFIG-01 | grid | Módulos relacionados que necesitan alineación en cuatro tracks. | No interpretar los cuatro tracks como cuatro inputs por fila. |
| APP-SHELL-001-USE-CONFIG-02 | flex | Tarea de flujo dominante, formulario o contenido que se apila por lectura. | No introducir columnas vacías para conservar una maqueta. |
| APP-SHELL-001-USE-CONFIG-03 | conversation | Chat como región principal, con lateral cuando corresponde. | No imitar la conversación con un formulario genérico. |
| APP-SHELL-001-USE-CONFIG-04 | conversation-preview | Conversación y documento necesitan leerse en paralelo. | No activar esta estructura si no existe documento real. |
| APP-SHELL-001-USE-CONFIG-05 | Menú collapsed | Prioriza espacio para la tarea manteniendo destinos reconocibles. | No borrar nombres accesibles ni perder ubicación actual. |
| APP-SHELL-001-USE-CONFIG-06 | Menú expanded | Hace visibles nombres y estructura de navegación cuando el ancho lo permite. | No cambiar rutas o permisos al expandir. |
| APP-SHELL-001-USE-CONFIG-07 | span 1 / 2 / 3 / 4 | Describe ocupación de módulos en Grid: cuatro cuartos, dos mitades, tres más uno o ancho completo. | No expresar prioridad de botones con span ni alterar reglas de filas de formularios. |
| APP-SHELL-001-USE-CONFIG-08 | contentAs=section | Se integra dentro de una página que ya tiene main; contentLabel identifica la región. | No producir dos regiones main equivalentes. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| APP-SHELL-001-USE-COPY-01 | Título | Comprobantes | El Section Header nombra la tarea, no repite el producto. |
| APP-SHELL-001-USE-COPY-02 | Contenido 1 / Contenido 2 | Resumen del periodo / Comprobantes por revisar | Los módulos de Body explican qué contienen. |
| APP-SHELL-001-USE-COPY-03 | Documento | Distribución de facturas del periodo | El resultado ampliado mantiene relación con la conversación que lo produjo. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| APP-SHELL-001-USE-STATE-01 | Pantalla inicial | El primer resultado de plataforma/función incluye Header completo según la regla vigente. | Aportar objetos reales de actions, company y user; las booleanas no bastan. |
| APP-SHELL-001-USE-STATE-02 | Cambio de destino | El host cambia Body/Section Header conservando identidad global. | Orientar título y foco a la nueva tarea, sin hacer selected a todas las rutas. |
| APP-SHELL-001-USE-STATE-03 | Colapsar menú | Cambia espacio de navegación, no datos de negocio. | Conservar contenido, destino y control de retorno. |
| APP-SHELL-001-USE-STATE-04 | Abrir preview | El host aporta documento y selecciona la composición correspondiente. | Mantener historial y borrador del Chat. |
| APP-SHELL-001-USE-STATE-05 | Expandir documento | La implementación conserva Chat montado pero hidden/inert. | No permitir que el contenido oculto siga recibiendo Tab. |
| APP-SHELL-001-USE-STATE-06 | Restaurar / cerrar | Se recupera conversación y el host resuelve selección del documento. | Regresar el foco a una ubicación conectada que siga existiendo. |

#### Comportamiento que ya ofrece la implementación

Header precede a Content; Sidebar y Main conviven; Main apila Section Header y Body. Body, Right sidebar y Document preview son regiones diferentes. Al expandir documento, React mantiene Chat montado pero hidden/inert; restaurar recupera su contexto. El host controla apertura, borrador, cierre y foco.

#### Teclado, foco y acceso

Conservar regiones de navegación y main, nivel de encabezados y orden lógico. Evitar un segundo main si se integra dentro de uno: contentAs puede ser section con nombre. Nada oculto o inert debe recibir foco. Verificar scroll y acceso al contenido final.

### Patrones de producto

<a id="app-shell-001-pattern-01"></a>

#### APP-SHELL-001-PATTERN-01 · Formulario en el shell

**Cuándo usar.** Crear una empresa dentro de la plataforma de escritorio.

**Antes de interactuar.** Conservar Header completo, navegación actual y Section Header local. Elegir flex para una captura dominante y aplicar el patrón aprobado de formularios.

**Interacción.** Agrupar datos relacionados en filas legibles de uno, dos o tres campos según contexto; los botones locales se alinean con la caja del input.

**Resultado.** Guardar y Cancelar pertenecen al formulario, con una única acción principal y retorno definido.

**Error y recuperación.** Conservar datos ante error o al regresar de otra sección; explicar salida que pierda trabajo.

**Teclado y foco.** El orden de Tab sigue la lectura del formulario; errores llevan a su contexto sin saltar al Header.

**Evita.** Usar los cuatro tracks para forzar cuatro campos por fila o repartir Guardar entre el Header global y el final del formulario.

<a id="app-shell-001-pattern-02"></a>

#### APP-SHELL-001-PATTERN-02 · Dashboard de módulos

**Cuándo usar.** Resumen de información con módulos de anchos distintos.

**Antes de interactuar.** Elegir Grid y spans por ancho mínimo útil de cada módulo; el contenido determina altura y los datos mantienen unidad/periodo.

**Interacción.** Distribuir un módulo de ancho completo, dos mitades o tres más uno cuando cada parte sigue siendo legible.

**Resultado.** El shell mantiene alineación y navegación; cada módulo conserva su familia y semántica propias.

**Error y recuperación.** Un módulo sin datos o fallido comunica su estado local sin vaciar el resto del dashboard.

**Teclado y foco.** Mantener encabezados y destinos en orden de lectura, sin trasladar foco al recibir datos automáticos.

**Evita.** Copiar el alto 1024 del ejemplo como alto fijo o rellenar con tarjetas falsas para completar cuatro columnas.

<a id="app-shell-001-pattern-03"></a>

#### APP-SHELL-001-PATTERN-03 · Conversación y documento

**Cuándo usar.** Una respuesta entrega un documento que la persona necesita revisar.

**Antes de interactuar.** Usar conversation-preview, distinguir messages, rightSidebar y documentPreview, y guardar el estado de apertura en el host.

**Interacción.** Al ampliar documento, ocultar e inactivar temporalmente Chat sin desmontarlo; el documento absorbe el ancho disponible.

**Resultado.** Restaurar devuelve historial y borrador, y cerrar retira el preview según la decisión de producto.

**Error y recuperación.** Si el documento falla, conservar conversación y una recuperación en la región del visor.

**Teclado y foco.** El host lleva foco al contexto ampliado y lo devuelve al control o resultado lógico al restaurar.

**Evita.** Perder el borrador para ganar ancho, dejar Tab en contenido oculto o tratar el preview como otro destino global.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| APP-SHELL-001-USE-LAYOUT-01 | Separación Header/Content | 32 px arriba/lados y 0 abajo en Header; Content aporta su separación una sola vez. | No sumar dos paddings para el mismo espacio. |
| APP-SHELL-001-USE-LAYOUT-02 | Altura útil | El host define viewport, scroll y mínimos del producto con contenido real. | No convertir 1440×1024 en geometría obligatoria de todas las pantallas. |
| APP-SHELL-001-USE-LAYOUT-03 | Poco ancho | Revisar menú, anchos mínimos y reflujo de módulos; conservar jerarquía y tarea. | No comprimir tipografía o inventar un modo móvil automático. |
| APP-SHELL-001-USE-LAYOUT-04 | Scroll | El final de formularios y documentos sigue siendo alcanzable dentro del contenedor real. | No ocultar acciones de cierre debajo de regiones de alto fijo. |
| APP-SHELL-001-USE-LAYOUT-05 | Temas | El tema pertenece al producto y los hijos oficiales resuelven sus roles. | No pintar manualmente Body o Header para fabricar otra variante. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Rutas, permisos, mínimos de pantalla, overflow, datos, contenido, selección de vista y retorno de foco. Toda plataforma o función nueva comienza con Header completo según la regla vigente.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `header` | Requerida en su caso: `HeaderProps` | Configuración completa del Header global con sus bloques y datos reales. |
| `sidebar` | Requerida en su caso: `SidebarProps` | Configuración del Sidebar global, presentación y contenido; no es el lateral de Chat. |
| `sectionHeader` | Requerida en su caso: `SectionHeaderProps` | Configuración del encabezado local de la pantalla o sección. |
| `children` | Requerida en su caso: `ReactNode` | Slot Body; contenido de producto y controles oficiales según layout. |
| `rightSidebar` | Opcional: `ReactNode` | Panel/Rail de conversación en su región; no reemplaza la navegación global Sidebar. |
| `documentPreview` | Opcional: `ReactNode` | Documento entregado en conversation-preview; se diferencia del contenido de la conversación. |
| `documentExpanded` | Opcional: `boolean` | Oculta/inactiva temporalmente el Chat en conversation-preview manteniéndolo montado; el host conserva estado. |
| `bodyLayout` | Opcional: `AppShellBodyLayout` | grid/flex/conversation/conversation-preview; elegir por estructura y tarea, no por estilo. |
| `contentAs` | Opcional: `'main' \| 'section'` | main por defecto o section cuando el contexto ya tiene main. |
| `contentLabel` | Opcional: `string` | Nombre de la región de contenido cuando se necesita distinguirla. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |
| `span` | Opcional: `1 \| 2 \| 3 \| 4` | Spans de AppShellGridItem: 1/2/3/4 tracks; no es cantidad de inputs. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **13 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `header/color/bg/default` | Roles de contenido/estado/superficie. |
| `header/size/min-width` | Geometría y separación de receta. |
| `header/spacing/padding` | Geometría y separación de receta. |
| `section-header/color/bg/default` | Roles de contenido/estado/superficie. |
| `section-header/radius/container` | Geometría y separación de receta. |
| `section-header/spacing/container-padding` | Geometría y separación de receta. |
| `section-header/spacing/section-gap` | Geometría y separación de receta. |
| `sidebar/color/bg/collapsed` | Roles de contenido/estado/superficie. |
| `sidebar/color/bg/expanded` | Roles de contenido/estado/superficie. |
| `sidebar/radius/container` | Geometría y separación de receta. |
| `sidebar/size/collapsed-width` | Geometría y separación de receta. |
| `sidebar/size/expanded-width` | Geometría y separación de receta. |
| `sidebar/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **APP-SHELL-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: header, sidebar, section-header, chat-document-viewer.

## Uso sin backend

Grid, Flex, Conversación o Conversación con preview del documento. En preview, Chat conserva 374 px y el documento llena el espacio restante. Gap raíz Header–Content de 0. Content aporta un único inset superior de 32 px, con laterales e inferior de 32. Conversación usa gap de 32. Todas las medidas propias consumen tokens Header/App Shell. header.logo y header.logoHeight heredados de Header controlan la marca y su altura.

```tsx
'use client';

import { useRef, useState } from 'react';
import { ThumbsUpIcon } from '@phosphor-icons/react/dist/csr/ThumbsUp';
import { ThumbsDownIcon } from '@phosphor-icons/react/dist/csr/ThumbsDown';
import { AppShell, AppShellGridItem, Button, Chat, ChatSidebar, ChatSidebarSection, ChatHistoryItem,
  ConversationResponse, ConversationResponseCopyIcon, ConversationResponsePreview, IconButton, Input,
  MenuItem, UserMessage, type AppShellBodyLayout, type ChatSidebarProps, ChatDocumentViewer } from '@/index';
import { DeliveredDocumentPreview, deliveredDocumentTitle, deliveredDocumentDescription } from './chat-document-viewer';

export function AppShellExample({initialBodyLayout = 'grid'}: {initialBodyLayout?: AppShellBodyLayout} = {}) {
  const [collapsed, setCollapsed] = useState(true);
  const [bodyLayout, setBodyLayout] = useState<AppShellBodyLayout>(initialBodyLayout);
  const [documentOpen, setDocumentOpen] = useState(initialBodyLayout === 'conversation-preview');
  const [documentExpanded, setDocumentExpanded] = useState(false);
  const [conversationStarted, setConversationStarted] = useState(initialBodyLayout === 'conversation-preview');
  const [documentConversation, setDocumentConversation] = useState(initialBodyLayout === 'conversation-preview');
  const [action, setAction] = useState('');
  const [tool, setTool] = useState<ChatSidebarProps['view']>('none');
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const reopen = useRef<HTMLButtonElement>(null);
  const inConversation = bodyLayout === 'conversation' || bodyLayout === 'conversation-preview';
  const sample = 'Muéstrame facturas de personas físicas con IVA retenido en marzo 2025';
  const composer = {label:'Redactar en conversación de App Shell',value:draft,onValueChange:setDraft,
    onSend:(text: string) => {if (text.trim()) {setMessages(current => [...current,text]); setDraft('');setConversationStarted(true);}}};
  const rightSidebar = <>
    {tool !== 'none' && <ChatSidebar view={tool} onViewChange={setTool} onCollapse={() => setTool('none')}>
      {tool === 'Chats' && <ChatSidebarSection title="Recientes">
        <ChatHistoryItem title={sample} selected onSelect={() => setAction(sample)}/>
      </ChatSidebarSection>}
    </ChatSidebar>}
    <ChatSidebar mode="rail" view={tool} onViewChange={setTool} plan={{plan:'Pro Plan',used:42,limit:150}}/>
  </>;
  function openDocument() {setDocumentOpen(true);setDocumentExpanded(false);setBodyLayout('conversation-preview');setConversationStarted(true);setDocumentConversation(true);}
  const response = <ConversationResponse body={<p>Aquí es donde va la respuesta de Beni</p>}
    previews={<ConversationResponsePreview title={deliveredDocumentTitle}/>}
    secondaryContent={<p>Esta solicitud puede convertirse en un indicador. ¿Deseas que lo creemos?</p>}
    additionalActions={<>
      <Button variant="primary" size="small" label="Crear indicador" onClick={() => setAction('Solicitud local: crear indicador')}/>
      <Button variant="secondary" size="small" label="Agregar a dashboard" onClick={() => setAction('Solicitud local: agregar a dashboard')}/>
    </>}
    feedbackActions={<>
      <IconButton variant="ghost" size="small" label="Me gusta" icon={ThumbsUpIcon} onClick={() => setAction('Me gusta')}/>
      <IconButton variant="ghost" size="small" label="No me gusta" icon={ThumbsDownIcon} onClick={() => setAction('No me gusta')}/>
      <IconButton variant="ghost" size="small" label="Copiar respuesta" icon={ConversationResponseCopyIcon} onClick={() => setAction('Solicitud local: copiar respuesta')}/>
    </>}/>;
  return <div className="my-4 space-y-4">
    <div className="flex flex-wrap items-center gap-4">
      <label className="inline-flex items-center gap-2">Distribución del contenido
        <select value={bodyLayout} onChange={event => {
          const value = event.currentTarget.value as AppShellBodyLayout;
          setBodyLayout(value);setDocumentOpen(value === 'conversation-preview');setDocumentExpanded(false);
          if (value === 'conversation-preview') {setConversationStarted(true);setDocumentConversation(true);}
        }}>
          <option value="grid">Grid</option><option value="flex">Flex</option>
          <option value="conversation">Conversación</option>
          <option value="conversation-preview">Conversación con documento</option>
        </select>
      </label>
      {inConversation && <button ref={reopen} type="button" className="bh-document-reopen"
        aria-expanded={documentOpen} onClick={openDocument}>Abrir documento entregado</button>}
    </div>
    <div className="overflow-x-auto">
      <AppShell className="bh-conversation-document-example" bodyLayout={bodyLayout} documentExpanded={documentExpanded}
        contentAs="section" contentLabel="Área de trabajo de muestra" rightSidebar={inConversation ? rightSidebar : undefined}
        header={{actions:{actions:5,onAction:next => setAction(next)},
          company:{companyName:'Empresa S.A. de C.V.',rfc:'CAC840428RH1',
            onToggle:() => setAction('Solicitud local: cambiar empresa')},
          user:{name:'Julia Ávila',avatar:{initials:'JA'},onToggle:() => setAction('Solicitud local: opciones de cuenta')}}}
        sidebar={{label:'Navegación del área de trabajo',collapsed,onCollapsedChange:setCollapsed,
          collapsedMenuItems:<MenuItem label="Inicio del área" href="#demo-shell-heading" current showRightIcon={false} showBeta={false}/>,
          expandedMenuItems:<MenuItem type="expanded" label="Inicio del área" href="#demo-shell-heading" current showRightIcon={false} showBeta={false}/>}}
        sectionHeader={{title:inConversation ? 'Beni' : 'Resumen contable',headingLevel:3,
          logoInsteadTitle:inConversation,description:inConversation ? 'Asistente de CONTPAQi'
            : 'Revisa los comprobantes del periodo y su estado de conciliación.'}}
        documentPreview={documentOpen ? <ChatDocumentViewer title={deliveredDocumentTitle}
          description={deliveredDocumentDescription} expanded={documentExpanded} headingLevel={4}
          onDownload={() => setAction('El anfitrión recibe la solicitud de descarga; esta demo no genera archivos.')}
          onExpand={() => setDocumentExpanded(value => !value)}
          onClose={() => {setDocumentOpen(false);setDocumentExpanded(false);setBodyLayout('conversation');reopen.current?.focus();}}>
          <DeliveredDocumentPreview onAction={setAction}/>
        </ChatDocumentViewer> : undefined}>
        {inConversation ? (conversationStarted ? <Chat state="started" composer={composer} messages={<>
          {documentConversation && <><UserMessage message={sample}/>{response}</>}
          {messages.map((text,index) => <UserMessage key={index} message={text}/>)}
        </>}/> : <Chat userName="Bruce Wayne" composer={composer} onSuggestion={setDraft}
          suggestions={['Muéstrame mis ingresos del mes','¿Cuánto IVA tengo por pagar?']}/>) : <>
          <div className={bodyLayout === 'grid' ? 'contents' : 'flex gap-[var(--bh-app-shell-gap)]'}>
            <AppShellGridItem span={2} className="grow basis-0 rounded-lg bg-slate-100 p-4"><h4>Comprobantes registrados</h4><p>128 en el periodo</p></AppShellGridItem>
            <AppShellGridItem span={2} className="grow basis-0 rounded-lg bg-slate-100 p-4"><h4>Por conciliar</h4><p>7 pendientes</p></AppShellGridItem>
          </div>
          <AppShellGridItem span={4} className="grow basis-0 rounded-lg bg-slate-100 p-4">
            <h4 id="demo-shell-heading">Revisión del periodo</h4>
            <Input id="demo-shell-note" label="Nota de revisión" placeholder="Añade una nota" required={false} showIcon={false} className="max-w-sm"/>
          </AppShellGridItem>
        </>}
      </AppShell>
    </div>
    <p role="status">{action && `Acción de muestra: ${action}`}</p>
  </div>;
}
```

Ejemplo compilado en [examples/app-shell.tsx](../../src/examples/app-shell.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [app-shell.tsx](../../src/components/app-shell.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type AppShellBodyLayout = 'grid' | 'flex' | 'conversation' | 'conversation-preview';

export interface AppShellProps {
  header: HeaderProps;
  sidebar: SidebarProps;
  sectionHeader: SectionHeaderProps;
  children: ReactNode;
  rightSidebar?: ReactNode;
  documentPreview?: ReactNode;
  documentExpanded?: boolean;
  bodyLayout?: AppShellBodyLayout;
  contentAs?: 'main' | 'section';
  contentLabel?: string;
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
AppShell: {header, sidebar, sectionHeader, children, rightSidebar, documentPreview,
  documentExpanded = false, bodyLayout = 'grid',
  contentAs: Content = 'main', contentLabel, className}: AppShellProps
AppShellGridItem: {span = 1, children, className}: {
  span?: 1 | 2 | 3 | 4;
  children: ReactNode;
  className?: string;
}
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Body admite composición reemplazable. El modo de conversación añade la región Right sidebar. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [app-shell.contract.v1.0.0.md](../../../../specs/components/app-shell.contract.v1.0.0.md) · SHA-256 `2019a24716e5b4225ad9eedd71fdf3736d63118a487fd174668e6e22f05d6894`.
- [app-shell.document-preview.amendment.v1.0.0.md](../../../../specs/components/app-shell.document-preview.amendment.v1.0.0.md) · SHA-256 `3d92872a949d48c79d3bfd3fc6da2ce98467a13d786c00c142c52078a785d8b4`.
- [forms.app-shell.amendment.v1.0.0.md](../../../../specs/patterns/forms.app-shell.amendment.v1.0.0.md) · SHA-256 `b7fdfdfacfff174dfb024e9bd397300aa5f48ea7fcae35977f05f3bc68b36788`.
- [tabs.local-navigation.amendment.v1.0.0.md](../../../../specs/patterns/tabs.local-navigation.amendment.v1.0.0.md) · SHA-256 `46195cdb9d425f2cef773a5b0686c1760d8a6511bb36319b085538608242e7e9`.
- [header-app-shell.spacing.amendment.v1.0.0.md](../../../../specs/components/header-app-shell.spacing.amendment.v1.0.0.md) · SHA-256 `9ba2bc44f4a1f8a496451921124aaf69871b20f4c52844509065285a025e6d51`.
- [header.logo-sizing.amendment.v1.0.0.md](../../../../specs/components/header.logo-sizing.amendment.v1.0.0.md) · SHA-256 `779482259aec80e0946f50a35d3c854f8a60d76e70669dd34b25fa2fb7c98a5e`.
- [tables-pagination-selection.amendment.v1.0.0.md](../../../../specs/patterns/tables-pagination-selection.amendment.v1.0.0.md) · SHA-256 `e72825cdddb887203fb061fb09c14847a39c08ed2c0ff9f26bcc1b5fe0558326`.
- [feedback.contextual-temporary.amendment.v1.0.0.md](../../../../specs/patterns/feedback.contextual-temporary.amendment.v1.0.0.md) · SHA-256 `cc41018c107b8c934a9057ffabc7405735537c365746d050e0914d5a3d9a4127`.
- [app-shell.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/app-shell.contextual-usage.amendment.v1.0.0.md) · SHA-256 `38d1bad814dbaab652badcd5bcfa14c7cea84704b01fa266fdb4a509692b9e52`.
- [contextual-use.structure-and-navigation.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md) · SHA-256 `d6ee868dfe1c64c73dffe03260cf65674405c2bfd0e5c356b1903c84ace90773`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/app-shell.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
