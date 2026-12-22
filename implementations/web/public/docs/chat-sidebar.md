# Chat Sidebar · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHAT-SIDEBAR-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chat-sidebar.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Dar acceso a historial o módulos relacionados con la conversación en el lateral derecho.

V1 ofrece un historial de acceso único con Rail o Panel, mutuamente excluyentes. V2, predeterminada, cambia entre Chats, Indicadores, Papeles de trabajo y Vinculaciones y puede mostrar selección y novedades.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-SIDEBAR-001-USE-INTENT-01 | Historial como acceso lateral único | Chat Sidebar V1 | Rail y Panel alternan un único propósito de historial. |
| CHAT-SIDEBAR-001-USE-INTENT-02 | Varios módulos de conversación | Chat Sidebar V2 | Chats, Indicadores, Papeles de trabajo y Vinculaciones conservan vistas propias. |
| CHAT-SIDEBAR-001-USE-INTENT-03 | Navegación global de la plataforma | Sidebar | La estructura de destinos globales es distinta del lateral de conversación. |
| CHAT-SIDEBAR-001-USE-INTENT-04 | Mostrar un resultado ampliado | Chat Document Viewer en su región | No convertir Panel en el contenido completo de un documento. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-SIDEBAR-001-USE-PART-01 | Rail | Accesos compactos para abrir la vista del lateral. | No sustituirlos por Ghost sin selección persistente. |
| CHAT-SIDEBAR-001-USE-PART-02 | Panel | Contenido de una vista activa y controles de cabecera. | No mostrar un Panel sin vista en V2. |
| CHAT-SIDEBAR-001-USE-PART-03 | Content | Slot compartido con contenido de navegación en Rail o filas/secciones en Panel. | No esperar que contenido propio se sincronice entre modos. |
| CHAT-SIDEBAR-001-USE-PART-04 | Plan | Uso del plan fuera de Content, compacto en Rail V2. | No mezclarlo entre conversaciones o esconderlo por reemplazar children. |
| CHAT-SIDEBAR-001-USE-PART-05 | Shortcuts | Atajos pertinentes del Panel. | No tratarlos como navegación global de producto. |
| CHAT-SIDEBAR-001-USE-PART-06 | Cabecera V1 | Figma ordena título/Buscar/Cerrar; React mantiene Cerrar/título/Buscar. | No ocultar la diferencia ni normalizarla por accidente. |

### Variantes, tamaños, superficie e iconos

Once variantes vigentes: nueve V2 y dos V1. Content es un Slot compartido, con significado diferente en Rail y Panel. El plan está fuera de Content. V2 admite view=none solo en Rail; Panel requiere vista activa. Las alturas 791/775 son referencias, sin mínimo de maestro.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-SIDEBAR-001-USE-CONFIG-01 | version=v1 | Historial único a la derecha con Rail/Panel mutuamente exclusivos. | No fabricar cuatro accesos vacíos para imitar V2. |
| CHAT-SIDEBAR-001-USE-CONFIG-02 | version=v2 | Default; cuatro módulos con selección y novedades por vista. | No usarla cuando solo se necesita un acceso único sin más módulos. |
| CHAT-SIDEBAR-001-USE-CONFIG-03 | mode=rail | Ahorra espacio manteniendo accesos y plan según versión. | No confundir colapso con borrar contenido o cambiar de conversación. |
| CHAT-SIDEBAR-001-USE-CONFIG-04 | mode=panel | Expone el contenido de la vista activa. | No usar view=none en Panel V2. |
| CHAT-SIDEBAR-001-USE-CONFIG-05 | view=none | Solo Rail V2 sin vista seleccionada. | No marcar una vista arbitraria para colorear la barra. |
| CHAT-SIDEBAR-001-USE-CONFIG-06 | railItems | Configura disabled/showNotification por vista sin cambiar la colección oficial. | No convertir la prop en una lista arbitraria de módulos. |
| CHAT-SIDEBAR-001-USE-CONFIG-07 | children omitido / null / propio | Defaults de cuatro destinos / vacío explícito / reemplazo real. | No interpretar null como defaults ni duplicar el contenido al reemplazar. |
| CHAT-SIDEBAR-001-USE-CONFIG-08 | Once variantes | Nueve V2 y dos V1; conservar combinaciones permitidas. | No multiplicar mode/view/version sin restricciones. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-SIDEBAR-001-USE-COPY-01 | Panel | Chats / Indicadores / Papeles de trabajo / Vinculaciones | Nombra la vista activa real. |
| CHAT-SIDEBAR-001-USE-COPY-02 | Historial con cuatro módulos vacíos | V1 si solo hay historial | La versión responde al alcance, no a la apariencia más reciente. |
| CHAT-SIDEBAR-001-USE-COPY-03 | Cerrar Chat | Contraer panel, si ese es el efecto | La etiqueta no promete terminar conversación ni borrar mensajes. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-SIDEBAR-001-USE-STATE-01 | Rail sin vista | V2 puede conservar view=none. | Todos los accesos permanecen sin selección hasta abrir una vista real. |
| CHAT-SIDEBAR-001-USE-STATE-02 | Abrir vista | onViewChange solicita la vista; el host decide Panel/selección. | No marcar selected antes de aplicar el estado real. |
| CHAT-SIDEBAR-001-USE-STATE-03 | Cambiar vista | El host cambia contenido y mantiene coherencia entre Rail y Panel. | Conservar borradores y contexto de la conversación. |
| CHAT-SIDEBAR-001-USE-STATE-04 | Buscar | onSearch solicita la búsqueda de la vista actual. | No afirma consultar automáticamente al servidor. |
| CHAT-SIDEBAR-001-USE-STATE-05 | Cerrar / colapsar | onCollapse solicita retirar el Panel según versión y host. | No borrar historial ni cambiar empresa. |
| CHAT-SIDEBAR-001-USE-STATE-06 | Novedades | Se gestionan por vista y permanecen independientes de selección. | No limpiarlas por el simple clic sin política de lectura. |
| CHAT-SIDEBAR-001-USE-STATE-07 | Cambio de Content | Puede modificar filas o accesos personalizados. | Plan permanece fuera y no se sincroniza automáticamente. |

#### Comportamiento que ya ofrece la implementación

V2: children omitido activa los cuatro destinos; contenido propio los reemplaza y null deja vacío. V1 usa acceso único y alterna rail/panel desde el host. Figma V1 ordena título, Buscar, Cerrar; React conserva Cerrar, título, Buscar. No ocultar esa diferencia ni copiarla como norma Figma.

En web, plan se presenta en Rail V2 y Panel V1; el Panel V2 no lo inserta automáticamente. Expanded está disponible como componente independiente.

#### Teclado, foco y acceso

Nombre de vista, selección, teclado y foco conservados al abrir/cerrar; el host coordina Panel y Rail. No convertir los Ghost de buscar/cerrar en navegación multi-vista. No borrar novedades automáticamente por abrir una vista.

### Patrones de producto

<a id="chat-sidebar-001-pattern-01"></a>

#### CHAT-SIDEBAR-001-PATTERN-01 · V2 con cambio de módulo

**Cuándo usar.** La conversación permite consultar chats e indicadores en el lateral.

**Antes de interactuar.** Elegir V2, decidir vista inicial y mode, conservar cuatro destinos oficiales y datos de Plan externos a Content.

**Interacción.** Activar un Rail Item solicita la vista; el host abre Panel con contenido correspondiente y selected coherente.

**Resultado.** Cambiar de módulo conserva el Chat principal y su borrador; el lateral orienta la vista actual.

**Error y recuperación.** Una consulta fallida de indicadores muestra recuperación dentro de ese Panel sin borrar historial de Chats.

**Teclado y foco.** Al abrir/cerrar, gestionar entrada y retorno de foco sin ocultar un control enfocado; novedades no equivalen a selección.

**Evita.** Reconstruir Rail con Icon Buttons genéricos, usar view=none en Panel o limpiar todos los Dots al abrir.

<a id="chat-sidebar-001-pattern-02"></a>

#### CHAT-SIDEBAR-001-PATTERN-02 · V1 para historial único

**Cuándo usar.** Solo se necesita abrir y cerrar el historial a la derecha.

**Antes de interactuar.** Elegir V1 y preparar Content de historial; no introducir módulos ficticios para justificar V2.

**Interacción.** El host alterna acceso Rail y Panel mutuamente exclusivos, conservando título y acciones propios.

**Resultado.** Cerrar el Panel devuelve a la conversación sin perder el borrador ni el historial.

**Error y recuperación.** Si falla cargar conversaciones, conservar acceso y explicar recuperación en Panel.

**Teclado y foco.** El host restaura el foco al acceso visible; en Figma respetar título/Buscar/Cerrar y en web documentar su orden observado diferente.

**Evita.** Copiar el orden React como norma Figma o suponer que cambiar mode almacena/persiste conversaciones automáticamente.

<a id="chat-sidebar-001-pattern-03"></a>

#### CHAT-SIDEBAR-001-PATTERN-03 · Reemplazar Content sin afectar el plan

**Cuándo usar.** La aplicación necesita secciones de historial propias.

**Antes de interactuar.** Distinguir undefined, null y ReactNode propio; confirmar qué contenido pertenece a cada modo.

**Interacción.** Reemplazar solo el Slot correspondiente con componentes compatibles y mantener Plan en su región.

**Resultado.** Las secciones siguen la tarea y el plan conserva lectura separada de consumo.

**Error y recuperación.** Un vacío real puede mostrarse con contenido de producto sin inventar conversaciones de ejemplo.

**Teclado y foco.** Mantener IDs y nombres de regiones; cambios de contenido no deben dejar foco en un nodo retirado.

**Evita.** Duplicar defaults junto a children propio o esconder Plan dentro de una sección de historial.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-SIDEBAR-001-USE-LAYOUT-01 | Altura | 791/775 px son referencias; la raíz no impone ese mínimo universal. | No cortar el Panel o forzar scroll exterior con un alto de muestra. |
| CHAT-SIDEBAR-001-USE-LAYOUT-02 | Ancho y modo | Rail/Panel responden al espacio y a la vista, con combinaciones reales por versión. | No crear un modo móvil no especificado. |
| CHAT-SIDEBAR-001-USE-LAYOUT-03 | Región derecha | Convive con Chat/preview según App Shell. | No sustituir navegación global ni superponerlo al borrador. |
| CHAT-SIDEBAR-001-USE-LAYOUT-04 | Plan | Permanece separado de Content y usa su propia proporción real. | No copiar el arco Figma como dato de consumo. |
| CHAT-SIDEBAR-001-USE-LAYOUT-05 | Figma/web | Conservar diferencias registradas y el destino de cada regla. | No afirmar una corrección visual que no se implementó. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Version, modo, vista, contenido, búsqueda, cambios de vista, cierre, foco, datos y plan real.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `mode` | Opcional: `'panel'` | rail o panel, con las combinaciones permitidas por la versión. |
| `view` | Requerida en su caso: `View` | Vista activa. none solo en V2 rail; V1 usa Chats. |
| `railItems` | Opcional: `Partial<Record<View, Pick<ChatRailItemProps, 'disabled' \| 'showNotification'>>>` | En V2 rail configura disabled/showNotification por vista sin cambiar la colección oficial. |
| `version` | Opcional: `'v2'` | v2 por defecto; v1 solo Historial/Chats con un acceso único. |
| `title` | Opcional: `string` | Título editable del Panel V1; no cambia las vistas de V2. |
| `children` | Opcional: `ReactNode` | Content: undefined conserva navegación V2 predeterminada, null vacío o contenido propio. |
| `shortcuts` | Opcional: `ReactNode` | Atajos pertinentes al Panel, antes del contenido; no navegación global. |
| `plan` | Opcional: `Omit<ChatPlanUsageProps, 'mode'>` | Nombre, uso y límite reales; en V2 rail se representa compacto. |
| `onViewChange` | Requerida en su caso: `(view: View) => void` | Solicita la vista; el host aplica selección y apertura coherentes. |
| `onSearch` | Opcional: `() => void` | Abre la búsqueda de la vista del host; no consulta un servicio automáticamente. |
| `onCollapse` | Opcional: `() => void` | Cierra el Panel conforme al host y restaura un destino de foco válido. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **99 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `chat-history-item/color/bg/hover` | Roles de contenido/estado/superficie. |
| `chat-history-item/color/bg/selected` | Roles de contenido/estado/superficie. |
| `chat-history-item/color/stroke/focus` | Roles de contenido/estado/superficie. |
| `chat-history-item/color/text/body` | Roles de contenido/estado/superficie. |
| `chat-history-item/color/text/support` | Roles de contenido/estado/superficie. |
| `chat-history-item/font/body-size` | Escala y tipografía de receta. |
| `chat-history-item/font/family` | Escala y tipografía de receta. |
| `chat-history-item/font/line-height` | Escala y tipografía de receta. |
| `chat-history-item/font/medium` | Escala y tipografía de receta. |
| `chat-history-item/font/meta-size` | Escala y tipografía de receta. |
| `chat-history-item/font/regular` | Escala y tipografía de receta. |
| `chat-history-item/font/tracking` | Escala y tipografía de receta. |
| `chat-history-item/radius/control` | Geometría y separación de receta. |
| `chat-history-item/size/icon` | Geometría y separación de receta. |
| `chat-history-item/size/row` | Geometría y separación de receta. |
| `chat-history-item/spacing/lg` | Geometría y separación de receta. |
| `chat-history-item/spacing/none` | Geometría y separación de receta. |
| `chat-history-item/spacing/sm` | Geometría y separación de receta. |
| `chat-history-item/stroke/focus` | Geometría y separación de receta. |
| `chat-plan-usage/color/bg/progress` | Roles de contenido/estado/superficie. |
| `chat-plan-usage/color/bg/ring-track` | Roles de contenido/estado/superficie. |
| `chat-plan-usage/color/bg/surface` | Roles de contenido/estado/superficie. |
| `chat-plan-usage/color/bg/track` | Roles de contenido/estado/superficie. |
| `chat-plan-usage/color/text/accent` | Roles de contenido/estado/superficie. |
| `chat-plan-usage/color/text/body` | Roles de contenido/estado/superficie. |
| `chat-plan-usage/font/bold` | Escala y tipografía de receta. |
| `chat-plan-usage/font/family` | Escala y tipografía de receta. |
| `chat-plan-usage/font/line-height` | Escala y tipografía de receta. |
| `chat-plan-usage/font/medium` | Escala y tipografía de receta. |
| `chat-plan-usage/font/meta-size` | Escala y tipografía de receta. |
| `chat-plan-usage/font/title-size` | Escala y tipografía de receta. |
| `chat-plan-usage/font/tracking` | Escala y tipografía de receta. |
| `chat-plan-usage/radius/full` | Geometría y separación de receta. |
| `chat-plan-usage/radius/panel` | Geometría y separación de receta. |
| `chat-plan-usage/size/icon` | Geometría y separación de receta. |
| `chat-plan-usage/size/ring` | Geometría y separación de receta. |
| `chat-plan-usage/size/track` | Geometría y separación de receta. |
| `chat-plan-usage/spacing/lg` | Geometría y separación de receta. |
| `chat-plan-usage/spacing/none` | Geometría y separación de receta. |
| `chat-plan-usage/spacing/sm` | Geometría y separación de receta. |
| `chat-sidebar-section/color/text/support` | Roles de contenido/estado/superficie. |
| `chat-sidebar-section/font/body-size` | Escala y tipografía de receta. |
| `chat-sidebar-section/font/family` | Escala y tipografía de receta. |
| `chat-sidebar-section/font/line-height` | Escala y tipografía de receta. |
| `chat-sidebar-section/font/regular` | Escala y tipografía de receta. |
| `chat-sidebar-section/font/tracking` | Escala y tipografía de receta. |
| `chat-sidebar-section/size/heading` | Geometría y separación de receta. |
| `chat-sidebar-section/spacing/lg` | Geometría y separación de receta. |
| `chat-sidebar-section/spacing/none` | Geometría y separación de receta. |
| `chat-sidebar-section/spacing/sm` | Geometría y separación de receta. |
| `chat-sidebar/color/bg/progress` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/bg/rail` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/bg/selected` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/bg/surface` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/bg/track` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/border/divider` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/border/edge` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/text/accent` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/text/body` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/text/support` | Roles de contenido/estado/superficie. |
| `chat-sidebar/color/text/title` | Roles de contenido/estado/superficie. |
| `chat-sidebar/font/body-size` | Escala y tipografía de receta. |
| `chat-sidebar/font/bold` | Escala y tipografía de receta. |
| `chat-sidebar/font/family` | Escala y tipografía de receta. |
| `chat-sidebar/font/line-height` | Escala y tipografía de receta. |
| `chat-sidebar/font/medium` | Escala y tipografía de receta. |
| `chat-sidebar/font/meta-size` | Escala y tipografía de receta. |
| `chat-sidebar/font/regular` | Escala y tipografía de receta. |
| `chat-sidebar/font/title-size` | Escala y tipografía de receta. |
| `chat-sidebar/font/tracking` | Escala y tipografía de receta. |
| `chat-sidebar/radius/control` | Geometría y separación de receta. |
| `chat-sidebar/radius/full` | Geometría y separación de receta. |
| `chat-sidebar/radius/panel` | Geometría y separación de receta. |
| `chat-sidebar/size/header` | Geometría y separación de receta. |
| `chat-sidebar/size/panel` | Geometría y separación de receta. |
| `chat-sidebar/size/rail` | Geometría y separación de receta. |
| `chat-sidebar/spacing/lg` | Geometría y separación de receta. |
| `chat-sidebar/spacing/none` | Geometría y separación de receta. |
| `chat-sidebar/spacing/section` | Geometría y separación de receta. |
| `chat-sidebar/spacing/sm` | Geometría y separación de receta. |
| `chat-sidebar/spacing/xs` | Geometría y separación de receta. |
| `chat-sidebar/stroke/width` | Geometría y separación de receta. |
| `chat-tool-item/color/bg/hover` | Roles de contenido/estado/superficie. |
| `chat-tool-item/color/stroke/focus` | Roles de contenido/estado/superficie. |
| `chat-tool-item/color/text/body` | Roles de contenido/estado/superficie. |
| `chat-tool-item/color/text/disabled` | Roles de contenido/estado/superficie. |
| `chat-tool-item/font/body-size` | Escala y tipografía de receta. |
| `chat-tool-item/font/family` | Escala y tipografía de receta. |
| `chat-tool-item/font/line-height` | Escala y tipografía de receta. |
| `chat-tool-item/font/regular` | Escala y tipografía de receta. |
| `chat-tool-item/font/tracking` | Escala y tipografía de receta. |
| `chat-tool-item/radius/control` | Geometría y separación de receta. |
| `chat-tool-item/size/icon` | Geometría y separación de receta. |
| `chat-tool-item/size/row` | Geometría y separación de receta. |
| `chat-tool-item/spacing/lg` | Geometría y separación de receta. |
| `chat-tool-item/spacing/none` | Geometría y separación de receta. |
| `chat-tool-item/spacing/sm` | Geometría y separación de receta. |
| `chat-tool-item/spacing/xs` | Geometría y separación de receta. |
| `chat-tool-item/stroke/focus` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **CHAT-SIDEBAR-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat-rail-item, chat-history-item, chat-sidebar-section, chat-plan-usage.

## Uso sin backend

V2 predeterminada mantiene los cuatro módulos, el foco de marca y el Dot medium. version='v1' y view='Chats' muestran el historial con acceso único. onViewChange abre y onCollapse cierra; el anfitrión controla mode, búsqueda y datos. En V1, shortcuts precede a children en Content y plan se muestra al pie en modo panel. La notificación de fila de Chat History Item sigue disponible en Figma.

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ChatIcon } from '@phosphor-icons/react/dist/csr/Chat';
import { DotsThreeIcon } from '@phosphor-icons/react/dist/csr/DotsThree';
import { FolderIcon } from '@phosphor-icons/react/dist/csr/Folder';
import { LinkIcon } from '@phosphor-icons/react/dist/csr/Link';
import { PushPinIcon } from '@phosphor-icons/react/dist/csr/PushPin';
import { TableIcon } from '@phosphor-icons/react/dist/csr/Table';
import { ChatSidebar, ChatHistoryItem, ChatSidebarSection, ChatToolItem, IconButton, type ChatSidebarProps } from '@/index';

export function ChatSidebarExample() {
  return <div className="grid gap-8">
    <section aria-label="Chat Sidebar V2"><ChatSidebarV2Example/></section>
    <section aria-label="Chat Sidebar V1"><ChatSidebarV1Example/></section>
  </div>;
}

function ChatSidebarV2Example() {
  const [view, setView] = useState<Parameters<ChatSidebarProps['onViewChange']>[0]>('Chats');
  const [open, setOpen] = useState(false);
  const [folder, setFolder] = useState(false);
  const [active, setActive] = useState('pinned');
  const [action, setAction] = useState('');
  const fixtures = {
    Chats: ['Personas físicas con IVA Retenido', 'Análisis de IVA', 'Reembolsos de gastos de viaje aprobados en abril', 'Nuevo chat', ChatIcon],
    Indicadores: ['EFOS 2026', 'IVA retenido superior a 10,000', 'Resico Persona Moral', 'Nuevo indicador', TableIcon],
    'Papeles de trabajo': ['RESICO Persona Física', 'Persona Física RESICO', 'Resico Persona Moral', 'Nuevo papel de trabajo', TableIcon],
    Vinculaciones: ['CONTPAQi Contabilidad Nube', '', '', 'Vinculaciones externas', LinkIcon],
  } as const;
  const [pinned, folderLabel, recent, shortcut, icon] = fixtures[view];
  function item(id: string, title: string) {
    return <ChatHistoryItem title={title} selected={active === id} updated="1 sem" onSelect={() => setActive(id)} actions={<>
      <IconButton label={`Fijar ${title}`} icon={PushPinIcon} variant="ghost" size="small" onClick={() => setAction('Fijar')}/>
      <IconButton label={`Más acciones de ${title}`} icon={DotsThreeIcon} variant="ghost" size="small" onClick={() => setAction('Más acciones')}/>
    </>}/>;
  }
  return <div className="grid gap-4">
    <div className="flex h-[791px] items-stretch">
      <ChatSidebar view={open ? view : 'none'} mode="rail" plan={{plan: 'Pro Plan', used: 42, limit: 150}}
        railItems={{Chats: {showNotification: true}}}
        onViewChange={next => {setView(next); setOpen(true); setFolder(false); setActive('pinned');}}/>
      {open && <ChatSidebar view={view} onViewChange={setView} onSearch={() => setAction('Buscar')} onCollapse={() => setOpen(false)}
        shortcuts={<>
          {view === 'Vinculaciones' && <ChatToolItem label="Vinculaciones CONTPAQi"
            leading={<img src="/assets/chat-sidebar-connection.svg" alt="" width={24} height={24}/>} onActivate={() => setAction('Vinculaciones CONTPAQi')}/>}
          <ChatToolItem label={shortcut} icon={icon} onActivate={() => setAction(shortcut)}/>
        </>}>
        {view === 'Vinculaciones' ? <ChatSidebarSection title="Vinculaciones realizadas">
          <div className="bh-chat-sidebar-connection"><img src="/assets/chat-sidebar-logo.svg" alt="" width={23} height={24}/>{pinned}</div>
        </ChatSidebarSection> : <>
          <ChatSidebarSection title="Fijados">{item('pinned', pinned)}{view === 'Chats' && item('pinned-recent', recent)}</ChatSidebarSection>
          <ChatSidebarSection title="Carpetas">
            <ChatToolItem label={folderLabel} icon={FolderIcon} expanded={folder} onActivate={() => setFolder(!folder)}/>
            {folder && item('folder', recent)}
          </ChatSidebarSection>
          <ChatSidebarSection title="Recientes">{item('recent', recent)}</ChatSidebarSection>
        </>}
      </ChatSidebar>}
    </div>
    <output aria-label="Resultado de Chat Sidebar">{action}</output>
  </div>;
}


function ChatSidebarV1Example() {
  const [open, setOpen] = useState(false);
  const [folder, setFolder] = useState<string>();
  const [selected, setSelected] = useState(false);
  const [action, setAction] = useState('');
  const preview = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (moveFocus.current) preview.current?.querySelector<HTMLButtonElement>('.bh-chat-sidebar-disclosure')?.focus();
    moveFocus.current = false;
  }, [open]);

  function showPanel(expanded: boolean) {
    moveFocus.current = true;
    setOpen(expanded);
  }

  return <div className="grid gap-4">
    <div ref={preview} className="flex h-[775px] items-stretch">
      <ChatSidebar version="v1" mode={open ? 'panel' : 'rail'} view="Chats"
        onViewChange={() => showPanel(true)} onCollapse={() => showPanel(false)}
        onSearch={() => setAction('Buscar chats')} plan={{plan: 'Pro Plan', used: 41, limit: 150}}
        shortcuts={<ChatToolItem label="Nuevo chat" onActivate={() => setAction('Nuevo chat')}/>}>
        {open ? <div className="bh-chat-sidebar-history-groups">
          <ChatSidebarSection title="Carpetas">
            {['Indicadores', 'Papeles de trabajo 2026'].map(label => <ChatToolItem
              key={label} icon={FolderIcon} label={label} expanded={folder === label}
              onActivate={() => {setFolder(folder === label ? undefined : label); setAction(label);}}/>)}
          </ChatSidebarSection>
          <ChatSidebarSection title="Chats">
            <ChatHistoryItem title="Reporte de Ingresos 2026" updated="1 sem"
              selected={selected} onSelect={() => setSelected(true)}/>
          </ChatSidebarSection>
        </div> : undefined}
      </ChatSidebar>
    </div>
    <output aria-label="Resultado del historial de chats">{action}</output>
  </div>;
}
```

Ejemplo compilado en [examples/chat-sidebar.tsx](../../src/examples/chat-sidebar.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [chat-sidebar.tsx](../../src/components/chat-sidebar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ChatPlanUsageProps {
  plan: string;
  used: number;
  limit: number;
  mode?: 'expanded' | 'compact';
}

export type ChatSidebarV2Props = ({ mode?: 'panel'; view: View } | {
  mode: 'rail';
  view: View | 'none';
  railItems?: Partial<Record<View, Pick<ChatRailItemProps, 'disabled' | 'showNotification'>>>;
}) & {version?: 'v2'};

export type ChatSidebarV1Props = {version: 'v1'; mode?: 'rail' | 'panel'; view: 'Chats'; title?: string};

export type ChatSidebarProps = (ChatSidebarV1Props | ChatSidebarV2Props) & {
  children?: ReactNode;
  shortcuts?: ReactNode;
  plan?: Omit<ChatPlanUsageProps, 'mode'>;
  onViewChange: (view: View) => void;
  onSearch?: () => void;
  onCollapse?: () => void;
};

```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ChatSidebar: props: ChatSidebarProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Content nativo compartido por ambos modos y versiones. children sustituye el acceso o la navegación en Rail y compone las secciones en Panel. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [chat-sidebar.contract.v1.0.0.md](../../../../specs/components/chat-sidebar.contract.v1.0.0.md) · SHA-256 `04b36d5084784ff73b59a3ff202c936fa6326844796b2caba32cd1f807da0150`.
- [chat-sidebar.rail-item.amendment.v1.0.0.md](../../../../specs/components/chat-sidebar.rail-item.amendment.v1.0.0.md) · SHA-256 `acf87e008e2dbfc8ba420d3e4e7208d2359a0df7865e1fcac186517a7a799b6e`.
- [chat-sidebar.v1-rail-panel.amendment.v1.0.0.md](../../../../specs/components/chat-sidebar.v1-rail-panel.amendment.v1.0.0.md) · SHA-256 `54e0d3559ce554defe5594c228a4f29beee8d22321bfe6f2e295e447dc636426`.
- [chat-sidebar.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/chat-sidebar.contextual-usage.amendment.v1.0.0.md) · SHA-256 `1319e8acd151f2383d413e29934b60c19428970a33b4b027b8196bfeaeb5bfa5`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/chat-sidebar.v1-rail-panel.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
