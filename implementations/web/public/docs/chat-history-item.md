# Chat History Item · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHAT-HISTORY-ITEM-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chat-history-item.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Identificar una conversación del historial y ofrecer sus acciones locales.

Usar para abrir una conversación existente; Chat Tool Item inicia una acción o despliega una agrupación. Mantener título completo aunque su representación se trunque.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-HISTORY-ITEM-001-USE-INTENT-01 | Abrir una conversación existente | Chat History Item | El título y la selección vinculan una fila con un historial real. |
| CHAT-HISTORY-ITEM-001-USE-INTENT-02 | Crear un chat o expandir carpeta | Chat Tool Item | Se inicia una acción o agrupación, sin conversación existente seleccionada. |
| CHAT-HISTORY-ITEM-001-USE-INTENT-03 | Cambiar módulo del lateral | Chat Rail Item | Chats/Indicadores son vistas, no registros del historial. |
| CHAT-HISTORY-ITEM-001-USE-INTENT-04 | Operar sobre esa conversación | Actions de la fila | Fijar, renombrar o más opciones se separan de la apertura principal. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-HISTORY-ITEM-001-USE-PART-01 | Title | String en web; Slot en Figma; nombre completo aunque se trunque visualmente. | No guardar la elipsis como título real. |
| CHAT-HISTORY-ITEM-001-USE-PART-02 | Updated | Texto de actualización del host en Default. | No calcular antigüedad ficticia a partir de la muestra. |
| CHAT-HISTORY-ITEM-001-USE-PART-03 | Selected | Conversación actualmente abierta. | No confundir con fijado, leído o novedad. |
| CHAT-HISTORY-ITEM-001-USE-PART-04 | Actions | Slot abierto fuera del botón principal. | No anidar un botón dentro de otro. |
| CHAT-HISTORY-ITEM-001-USE-PART-05 | Dot small | Novedad opcional ya disponible en web actual. | No presentar el pendiente histórico de base como ausencia vigente. |
| CHAT-HISTORY-ITEM-001-USE-PART-06 | onSelect | Apertura real de conversación; si falta, el principal queda disabled. | No aparentar una fila operativa sin callback. |

### Variantes, tamaños, superficie e iconos

Cuatro combinaciones fuente Default/Hover × Selected. Figma tiene Slots Title y Actions; web recibe title como string y actions como ReactNode. Dot notification small opcional, apagado por defecto, ya incluido en web actual. Selected no equivale a novedad.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-HISTORY-ITEM-001-USE-CONFIG-01 | Default / Selected=false | Historial disponible sin ser el abierto. | No ocultar título para mostrar todas las acciones permanentemente. |
| CHAT-HISTORY-ITEM-001-USE-CONFIG-02 | Default / Selected=true | Conversación abierta identificable aun sin hover. | No marcar varias como actuales a la vez. |
| CHAT-HISTORY-ITEM-001-USE-CONFIG-03 | Hover / Selected=false | La fila expone acciones según receta. | No hacer que pulsarlas abra también la conversación. |
| CHAT-HISTORY-ITEM-001-USE-CONFIG-04 | Hover / Selected=true | Exploración de la conversación abierta con acciones disponibles. | No usar hover como estado de novedad. |
| CHAT-HISTORY-ITEM-001-USE-CONFIG-05 | Foco en web | También permite alcanzar Actions, además de hover. | No depender solo del puntero para Fijar o Más opciones. |
| CHAT-HISTORY-ITEM-001-USE-CONFIG-06 | showNotification=true | Novedad real con política del host; apagado por defecto. | No deducirla de selected=false. |
| CHAT-HISTORY-ITEM-001-USE-CONFIG-07 | actions propio | Operaciones pertinentes a ese historial y callbacks reales. | No fijar cantidad ni copiar un menú que no existe. |
| CHAT-HISTORY-ITEM-001-USE-CONFIG-08 | Sin onSelect | Botón principal disabled según implementación. | No inventar selección mediante un onClick exterior. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-HISTORY-ITEM-001-USE-COPY-01 | Nueva conversación 1 | Reembolsos de gastos de noviembre | Un título distingue consultas similares. |
| CHAT-HISTORY-ITEM-001-USE-COPY-02 | 1 sem fijo | Fecha o antigüedad real de actualización | No copiar la muestra como dato persistente. |
| CHAT-HISTORY-ITEM-001-USE-COPY-03 | Más | Más opciones de conversación identificada | El menú real conserva el contexto de esa fila. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-HISTORY-ITEM-001-USE-STATE-01 | Fila no abierta | Muestra título y Updated según receta. | Conservar identificación y alcance de la conversación. |
| CHAT-HISTORY-ITEM-001-USE-STATE-02 | Fila seleccionada | El host indica la conversación abierta y comunica aria-current. | No equiparar a un filtro elegido. |
| CHAT-HISTORY-ITEM-001-USE-STATE-03 | Hover | Exposición temporal de acciones en lugar de Updated. | Mantener acceso por teclado equivalente. |
| CHAT-HISTORY-ITEM-001-USE-STATE-04 | Focus dentro de fila | Web también expone Actions. | No recortar foco o esconder la acción al abandonar el puntero. |
| CHAT-HISTORY-ITEM-001-USE-STATE-05 | Activar acción local | Se ejecuta sobre esta conversación, separada de onSelect. | No propagar un click a la apertura principal. |
| CHAT-HISTORY-ITEM-001-USE-STATE-06 | Novedades | Dot es decorativo y el host añade anuncio si hace falta. | No borrar automáticamente al enfocar ni convertir en cantidad. |

#### Comportamiento que ya ofrece la implementación

Default muestra Updated y Hover acciones; web también expone acciones con foco. onSelect abre la conversación según host; sin callback el botón principal queda disabled. Actions se compone fuera del botón principal y no se anida dentro de él.

#### Teclado, foco y acceso

Título completo como nombre y atributo title; fila seleccionada comunica aria-current. Dot es decorativo y el host añade anuncio de novedades cuando sea necesario. No depender del hover para acceder a las acciones.

### Patrones de producto

<a id="chat-history-item-001-pattern-01"></a>

#### CHAT-HISTORY-ITEM-001-PATTERN-01 · Abrir una conversación reciente

**Cuándo usar.** El Panel presenta varias conversaciones guardadas.

**Antes de interactuar.** Aportar título completo, dato Updated vigente, ID del host y onSelect del historial concreto.

**Interacción.** Activar el principal abre esa conversación; el host actualiza selected y presenta sus messages y borrador correspondiente.

**Resultado.** La fila abierta permanece identificable aunque el puntero salga; novedades siguen su política independiente.

**Error y recuperación.** Si no puede cargarse, conservar contexto y una recuperación explícita, sin mostrar mensajes de otra conversación como reemplazo.

**Teclado y foco.** La fila y sus acciones se alcanzan por teclado; title conserva el nombre completo si visualmente se corta.

**Evita.** Tomar el primer historial al enfocarlo o confundir selected con leído.

<a id="chat-history-item-001-pattern-02"></a>

#### CHAT-HISTORY-ITEM-001-PATTERN-02 · Operación local de fijado

**Cuándo usar.** La persona quiere fijar un historial sin abrir otra conversación.

**Antes de interactuar.** Aportar Actions como controles hermanos del principal, con nombre y efecto vinculados a esa conversación.

**Interacción.** Hover o foco permiten acceder a la acción; activarla no debe disparar onSelect del principal.

**Resultado.** Tras confirmación, el host actualiza orden/sección y el estado real de fijado, sin convertirlo en selected.

**Error y recuperación.** Un fallo mantiene conversación y estado anterior o explica qué no se guardó.

**Teclado y foco.** Si la fila cambia de sección, resolver dónde queda el foco y mantener acceso a la misma operación.

**Evita.** Anidar botones, depender solo de hover o mostrar el título truncado también en el menú de gestión.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-HISTORY-ITEM-001-USE-LAYOUT-01 | Título largo | Truncado visual permitido, nombre completo en title y accesibilidad. | No editar datos para que encajen. |
| CHAT-HISTORY-ITEM-001-USE-LAYOUT-02 | Dos áreas de acción | Principal y Actions permanecen separados en DOM y comportamiento. | No hacer toda la fila un botón exterior con botones internos. |
| CHAT-HISTORY-ITEM-001-USE-LAYOUT-03 | Orden | Updated, fijado y orden los define el host. | No mover la fila por recibir foco. |
| CHAT-HISTORY-ITEM-001-USE-LAYOUT-04 | Novedad actual | El Dot small ya forma parte de la implementación vigente. | No documentar una ausencia histórica como regla actual. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Conversación actual, fijado, menú, borrado, novedades, fecha relativa y foco después de retirar una fila.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `title` | Requerida en su caso: `string` | String en web, Slot editable en Figma; conservar título completo aunque se trunque visualmente. |
| `updated` | Opcional: `string` | Texto de actualización del host; no se calcula ni se actualiza automáticamente. |
| `selected` | Opcional: `boolean` | Conversación abierta; no implica fijado ni lectura. |
| `showNotification` | Opcional: `boolean` | Dot small opcional actual; su significado y limpieza pertenecen al host. |
| `onSelect` | Opcional: `() => void` | Solicita abrir esa conversación; su ausencia deshabilita el botón principal. |
| `actions` | Opcional: `ReactNode` | Slot de operaciones locales fuera del botón principal; acceso por teclado además de hover. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **CHAT-HISTORY-ITEM-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat-sidebar-section, chat-sidebar, dot.

## Uso sin backend

Composición y acciones del panel lateral. showNotification activa el Dot notification/small/default en la esquina superior final. El indicador inicia apagado y no cambia el layout de la fila.

```tsx
'use client';

import { useState } from 'react';
import { ChatHistoryItem } from '@/index';

export function ChatHistoryItemExample() {
  const [selected, setSelected] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  return <div id="demo-chat-history-item" className="max-w-[232px] space-y-2">
    <label><input type="checkbox" checked={showNotification}
      onChange={event => setShowNotification(event.currentTarget.checked)}/> Mostrar notificación</label>
    <ChatHistoryItem title="Reembolsos de gastos de viaje" updated="1 sem" selected={selected}
      showNotification={showNotification} onSelect={() => setSelected(!selected)}/>
  </div>;
}
```

Ejemplo compilado en [examples/chat-history-item.tsx](../../src/examples/chat-history-item.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [chat-sidebar.tsx](../../src/components/chat-sidebar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ChatHistoryItemProps {
  title: string;
  updated?: string;
  selected?: boolean;
  showNotification?: boolean;
  onSelect?: () => void;
  actions?: ReactNode;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ChatHistoryItem: {title, updated, selected = false, showNotification = false, onSelect, actions}: ChatHistoryItemProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Región de contenido reemplazable. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [chat-history-item.contract.v1.0.0.md](../../../../specs/components/chat-history-item.contract.v1.0.0.md) · SHA-256 `53407d42ee69e4326419540b4369a6343b53a0da86b506a5cf5f397d0de63e84`.
- [chat-history-item.notification.amendment.v1.0.0.md](../../../../specs/components/chat-history-item.notification.amendment.v1.0.0.md) · SHA-256 `494f2019c13167ee19dfb1f02773d0ff99d3a4a10c7b4354e3cfc3c381790b08`.
- [chat-history-item.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/chat-history-item.contextual-usage.amendment.v1.0.0.md) · SHA-256 `cb40e5f34170dfc6f788370fb5f28c26a3f1bd6b8b30b5de0b5885489b2d1578`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/conversation-preview-chat-history.web.2026-12-04.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
