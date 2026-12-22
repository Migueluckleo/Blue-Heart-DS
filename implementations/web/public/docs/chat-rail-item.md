# Chat Rail Item · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHAT-RAIL-ITEM-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chat-rail-item.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Abrir una vista del lateral y conservar cuál permanece activa.

Usar en navegación multi-vista de Chat Sidebar V2. Icon Button ejecuta acciones momentáneas; no representa por sí mismo qué módulo del Rail sigue seleccionado.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-RAIL-ITEM-001-USE-INTENT-01 | Abrir una vista persistente del lateral | Chat Rail Item | Selected representa cuál módulo del Rail permanece abierto. |
| CHAT-RAIL-ITEM-001-USE-INTENT-02 | Ejecutar una acción momentánea | Icon Button | El efecto no necesita una vista seleccionada en el Rail. |
| CHAT-RAIL-ITEM-001-USE-INTENT-03 | Abrir una conversación concreta | Chat History Item | Es una fila de historial dentro de Chats, no un módulo del lateral. |
| CHAT-RAIL-ITEM-001-USE-INTENT-04 | Marcar un filtro o panel local distinto | Chip / Tabs según su propósito | No reciclar el Rail como selector genérico. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-RAIL-ITEM-001-USE-PART-01 | Caja 48 px | Área del control oficial; no hay tamaños alternativos. | No reducirla para encajar más accesos. |
| CHAT-RAIL-ITEM-001-USE-PART-02 | Icono Light 24 px | Identifica la vista conservando el peso de receta. | No intercambiar por una imagen de marca. |
| CHAT-RAIL-ITEM-001-USE-PART-03 | Selected | Fondo/selección neutral persistente de la vista abierta. | No usar color de Focus para simularla. |
| CHAT-RAIL-ITEM-001-USE-PART-04 | Focus | Brand-strong para la ubicación de teclado. | No confundirlo con selected. |
| CHAT-RAIL-ITEM-001-USE-PART-05 | Dot medium 12 px | Novedad opcional, inset 4 y sin número. | No tratarlo como cantidad de mensajes. |
| CHAT-RAIL-ITEM-001-USE-PART-06 | Label | Nombre accesible del módulo y contexto de novedades cuando corresponde. | No depender de reconocer el glyph. |

### Variantes, tamaños, superficie e iconos

Ocho variantes: default/hover/focus/disabled × selected false/true. Caja 48 px e icono Light de 24; selección neutral, foco brand-strong. Dot notification medium 12 px opcional, apagado por defecto, inset 4. No hay contador o tamaño alternativo.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-RAIL-ITEM-001-USE-CONFIG-01 | selected=false | La vista no es la abierta; puede tener novedades. | No quitar el Dot por no estar seleccionado. |
| CHAT-RAIL-ITEM-001-USE-CONFIG-02 | selected=true | La vista está realmente activa en el host. | No activar varias por una preferencia visual. |
| CHAT-RAIL-ITEM-001-USE-CONFIG-03 | disabled=false | La vista puede solicitar apertura. | No interpretar disponibilidad como una carga terminada. |
| CHAT-RAIL-ITEM-001-USE-CONFIG-04 | disabled=true | Bloquea activación, incluso si conserva selección previa. | No borrar la vista seleccionada automáticamente. |
| CHAT-RAIL-ITEM-001-USE-CONFIG-05 | showNotification=false | Default sin señal de novedades. | No forzar un punto por cada elemento del Rail. |
| CHAT-RAIL-ITEM-001-USE-CONFIG-06 | showNotification=true | Existe novedad real y el host aporta política de lectura. | No prometer limpieza automática al activar. |
| CHAT-RAIL-ITEM-001-USE-CONFIG-07 | icon | Glyph oficial asociado a la vista. | No transformar el acceso en botón de envío. |
| CHAT-RAIL-ITEM-001-USE-CONFIG-08 | onActivate | Solicita apertura/cambio; el host aplica selected y contenido. | No confundir callback con una navegación completada. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-RAIL-ITEM-001-USE-COPY-01 | Icono de chat | Chats | El nombre identifica la vista del lateral. |
| CHAT-RAIL-ITEM-001-USE-COPY-02 | Punto rojo = 3 | Tiene novedades, si corresponde | El Dot sin número no acredita un conteo. |
| CHAT-RAIL-ITEM-001-USE-COPY-03 | Seleccionado por foco | Vista abierta por activación | La selección depende del estado del host, no del recorrido de Tab. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-RAIL-ITEM-001-USE-STATE-01 | Default sin selección | Acceso a una vista aún cerrada. | Conservar nombre y posibilidad de activación si está disponible. |
| CHAT-RAIL-ITEM-001-USE-STATE-02 | Default seleccionado | Vista abierta con apariencia neutral seleccionada. | No exigir foco para conservarla. |
| CHAT-RAIL-ITEM-001-USE-STATE-03 | Hover con o sin selección | Exploración temporal independiente de la vista activa. | No cambiar contenido por hover. |
| CHAT-RAIL-ITEM-001-USE-STATE-04 | Focus con o sin selección | Se navega con Tab/Shift+Tab y aparece el foco de teclado. | No seleccionar por el mero Tab. |
| CHAT-RAIL-ITEM-001-USE-STATE-05 | Disabled con o sin selección | La activación queda bloqueada y el estado seleccionado puede permanecer. | Explicar disponibilidad desde el host sin crear un error del Rail. |
| CHAT-RAIL-ITEM-001-USE-STATE-06 | Novedad | Dato independiente de las ocho combinaciones de estado/selected. | No convertir Dot en un noveno estado exclusivo. |

#### Comportamiento que ya ofrece la implementación

Botón nativo con aria-pressed. selected es controlado por la vista abierta, independiente de Focus o novedades. Disabled bloquea activación y conserva selección existente. onActivate solicita el cambio; Dot no se limpia automáticamente.

#### Teclado, foco y acceso

Nombre de vista y descripción Tiene novedades cuando aplica. Enter/Espacio activan; Focus por navegación de teclado, no selected. Mantener anillo sin recortes ni superposición.

### Patrones de producto

<a id="chat-rail-item-001-pattern-01"></a>

#### CHAT-RAIL-ITEM-001-PATTERN-01 · Cambiar de Chats a Indicadores

**Cuándo usar.** V2 conserva cuatro accesos y un Panel de vista activa.

**Antes de interactuar.** Definir view actual y pasar selected coherente a cada control; novedades se calculan por separado.

**Interacción.** Activar Indicadores llama al host, que abre su contenido y actualiza selección. Tab por sí solo solo mueve foco.

**Resultado.** Indicadores permanece seleccionado al salir el foco; Chats puede conservar su Dot si sigue teniendo novedades.

**Error y recuperación.** Si no puede abrirse la vista, explicar el problema en el contexto adecuado sin marcar otra vista arbitrariamente.

**Teclado y foco.** Enter/Espacio activan el botón enfocado; al cerrar Panel conservar un retorno lógico al Rail.

**Evita.** Reemplazar por Ghost selected, seleccionar al hacer Tab o dar a Dot un número que no existe.

<a id="chat-rail-item-001-pattern-02"></a>

#### CHAT-RAIL-ITEM-001-PATTERN-02 · Vista temporalmente no disponible

**Cuándo usar.** Una vista conserva contexto abierto pero no admite nuevas activaciones durante una condición real.

**Antes de interactuar.** El host define disabled y su explicación; selected puede conservar la vista existente según contrato.

**Interacción.** El control bloquea activación sin simular Loading ni modificar la política de novedades.

**Resultado.** Al volver a estar disponible, conserva el nombre y permite la operación real.

**Error y recuperación.** Un fallo de permisos o servicio se comunica desde el producto y no solo con un control gris sin motivo.

**Teclado y foco.** No depender del foco de disabled para explicar la restricción; revisar que el recorrido siga teniendo destino válido.

**Evita.** Borrar selección por deshabilitar, forzar otra vista para colorear el Rail o representar proceso con un Dot.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-RAIL-ITEM-001-USE-LAYOUT-01 | Geometría | 48 px de caja, 24 px de icono y Dot 12 px de notificación. | No fabricar small ni contador mediante CSS. |
| CHAT-RAIL-ITEM-001-USE-LAYOUT-02 | Selección y foco | Pueden coexistir y siguen roles distintos. | No recortar anillo con el contenedor del Rail. |
| CHAT-RAIL-ITEM-001-USE-LAYOUT-03 | Tooltip/contexto | La ayuda puede ampliar un acceso compacto, sin sustituir su nombre. | No exigir hover para conocer la vista. |
| CHAT-RAIL-ITEM-001-USE-LAYOUT-04 | Tema | Selected neutral y Focus brand-strong según receta. | No colorear cada vista como una severidad distinta. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Vista activa, navegación, novedades reales y disponibilidad por vista.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `icon` | Requerida en su caso: `Icon` | Glyph oficial asociado a esa vista; conserva el peso Light de la receta. |
| `selected` | Opcional: `boolean` | Vista abierta persistente; independiente de foco y novedades. |
| `disabled` | Opcional: `boolean` | Bloquea la activación o entrada nativa donde lo define la API; explicar restricciones necesarias en contexto. |
| `showNotification` | Opcional: `boolean` | Presencia de novedades, no cantidad; false inicialmente. |
| `onActivate` | Requerida en su caso: `() => void` | Solicita una acción definida por el host; no es navegación sin un destino o efecto. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **16 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `chat-rail-item/color/bg/hover` | Roles de contenido/estado/superficie. |
| `chat-rail-item/color/bg/selected` | Roles de contenido/estado/superficie. |
| `chat-rail-item/color/bg/selected-disabled` | Roles de contenido/estado/superficie. |
| `chat-rail-item/color/bg/selected-hover` | Roles de contenido/estado/superficie. |
| `chat-rail-item/color/icon/default` | Roles de contenido/estado/superficie. |
| `chat-rail-item/color/icon/disabled` | Roles de contenido/estado/superficie. |
| `chat-rail-item/color/icon/selected` | Roles de contenido/estado/superficie. |
| `chat-rail-item/color/stroke/focus` | Roles de contenido/estado/superficie. |
| `chat-rail-item/radius/control` | Geometría y separación de receta. |
| `chat-rail-item/radius/focus` | Geometría y separación de receta. |
| `chat-rail-item/size/control` | Geometría y separación de receta. |
| `chat-rail-item/size/focus` | Geometría y separación de receta. |
| `chat-rail-item/size/icon` | Geometría y separación de receta. |
| `chat-rail-item/spacing/none` | Geometría y separación de receta. |
| `chat-rail-item/spacing/notification-inset` | Geometría y separación de receta. |
| `chat-rail-item/stroke/focus` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **CHAT-RAIL-ITEM-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat-sidebar, icon-button, dot.

## Uso sin backend

Cambia la vista del panel lateral. Selección neutral, foco visible por teclado y Dot medium cuando la vista tiene novedades.

```tsx
'use client';

import { useState } from 'react';
import { ChatsIcon } from '@phosphor-icons/react/dist/csr/Chats';
import { LinkIcon } from '@phosphor-icons/react/dist/csr/Link';
import { SirenIcon } from '@phosphor-icons/react/dist/csr/Siren';
import { ChatRailItem } from '@/index';

export function ChatRailItemExample() {
  const [active, setActive] = useState('Vinculaciones');
  return <nav aria-label="Ejemplo de Chat Rail Item" className="flex items-center gap-4 px-2 py-3">
    <ChatRailItem label="Chats" icon={ChatsIcon}
      selected={active === 'Chats'} showNotification onActivate={() => setActive('Chats')}/>
    <ChatRailItem label="Vinculaciones" icon={LinkIcon}
      selected={active === 'Vinculaciones'} onActivate={() => setActive('Vinculaciones')}/>
    <ChatRailItem label="Indicadores" icon={SirenIcon} disabled onActivate={() => setActive('Indicadores')}/>
  </nav>;
}
```

Ejemplo compilado en [examples/chat-rail-item.tsx](../../src/examples/chat-rail-item.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [chat-rail-item.tsx](../../src/components/chat-rail-item.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ChatRailItemProps {
  label: string;
  icon: Icon;
  selected?: boolean;
  disabled?: boolean;
  showNotification?: boolean;
  onActivate: () => void;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ChatRailItem: {label, icon: Glyph, selected = false, disabled = false,
  showNotification = false, onActivate}: ChatRailItemProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Icono intercambiable y Dot fijo opcional. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [chat-rail-item.contract.v1.0.0.md](../../../../specs/components/chat-rail-item.contract.v1.0.0.md) · SHA-256 `60ff3acf2726e9a308f530a649fdd7ef56b303259c51d6d31c5fa4a93b177b4e`.
- [dot-icon-button.signals-actions.amendment.v1.0.0.md](../../../../specs/patterns/dot-icon-button.signals-actions.amendment.v1.0.0.md) · SHA-256 `467f7395b693f09b9afc4d4f26acb7f0a086de04b5496bc7647be75c7d4e39e6`.
- [chat-rail-item.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/chat-rail-item.contextual-usage.amendment.v1.0.0.md) · SHA-256 `035cc3ac9f8419b8ad74a7c1b608c9cdd77fad31b2337aa6f2829c8504932202`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/chat-rail-item.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
