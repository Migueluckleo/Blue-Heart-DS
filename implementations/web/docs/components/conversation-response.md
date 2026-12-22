# Conversation Response · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CONVERSATION-RESPONSE-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/conversation-response.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Presentar la respuesta de BENI o NAVI y los resultados que la acompañan.

Usar Body para la respuesta principal; Previews para resultados informativos; Additional actions para actuar sobre el resultado; Feedback actions para valorar o copiar.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CONVERSATION-RESPONSE-001-USE-INTENT-01 | Contestar como asistente | Conversation Response | Presenta autoría, cuerpo y resultados relacionados en una unidad de historial. |
| CONVERSATION-RESPONSE-001-USE-INTENT-02 | Mostrar lo que envió la persona | User Message | El emisor y el aspecto son distintos. |
| CONVERSATION-RESPONSE-001-USE-INTENT-03 | Redactar o corregir la pregunta | Conversation Composer | La respuesta no es una entrada editable por defecto. |
| CONVERSATION-RESPONSE-001-USE-INTENT-04 | Leer un resultado ampliado | Chat Document Viewer | Preview solo lo referencia informativamente dentro de la respuesta. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CONVERSATION-RESPONSE-001-USE-PART-01 | Agent | BENI/Fiscal y contable o NAVI/Super Agente. | No mezclar identidad de un agente con la categoría del otro. |
| CONVERSATION-RESPONSE-001-USE-PART-02 | Body | Respuesta principal que debe entenderse antes de operar sobre resultados. | No enterrarla debajo de una pila de tarjetas y botones. |
| CONVERSATION-RESPONSE-001-USE-PART-03 | Previews | Referencias informativas de resultados; Title y Badge comparten fila. | No convertir toda la tarjeta en enlace implícito. |
| CONVERSATION-RESPONSE-001-USE-PART-04 | Secondary content | Contexto complementario después de la respuesta. | No poner allí la única contestación útil. |
| CONVERSATION-RESPONSE-001-USE-PART-05 | Additional actions | Operaciones reales sobre resultados, con jerarquía de acciones. | No mezclarlas con Me gusta/Copiar. |
| CONVERSATION-RESPONSE-001-USE-PART-06 | Feedback actions | Valorar o copiar, separado de las operaciones de negocio. | No anunciar valoración enviada antes de ejecutarla. |

### Variantes, tamaños, superficie e iconos

Dos agentes: BENI/Fiscal y contable y NAVI/Super Agente. Cinco Slots: Body, Previews, Secondary content, Additional actions y Feedback actions; tres visibilidades independientes. Cantidades 1/1/1/2/3 son muestras. Preview mantiene Title y Badge Tabla en la misma fila según revisión actual.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CONVERSATION-RESPONSE-001-USE-CONFIG-01 | agent=BENI | Autor BENI con categoría Fiscal y contable. | No elegirlo por el color de la marca del producto. |
| CONVERSATION-RESPONSE-001-USE-CONFIG-02 | agent=NAVI | Autor NAVI con categoría Super Agente. | No mantener el nombre BENI sobre su personaje. |
| CONVERSATION-RESPONSE-001-USE-CONFIG-03 | animateAgent=false | Default; identidad estática suficiente para una respuesta ya publicada. | No animar todas las respuestas como espera indefinida. |
| CONVERSATION-RESPONSE-001-USE-CONFIG-04 | animateAgent=true | El contexto necesita movimiento y se respetan límites de Characters. | No ligar la pose al resultado de backend. |
| CONVERSATION-RESPONSE-001-USE-CONFIG-05 | showPreviews | Mostrar referencias cuando existen resultados pertinentes. | No reservar una tarjeta vacía para imitar la muestra. |
| CONVERSATION-RESPONSE-001-USE-CONFIG-06 | showSecondaryContent | Mostrar contexto opcional que amplía la contestación. | No ocultar información esencial para decidir. |
| CONVERSATION-RESPONSE-001-USE-CONFIG-07 | showAdditionalActions | Controla operaciones sobre el resultado, no la región de feedback. | No esperar que oculte todos los controles. |
| CONVERSATION-RESPONSE-001-USE-CONFIG-08 | Cinco Slots abiertos | Contenido y cantidad según la tarea; 1/1/1/2/3 son muestras. | No fijar dos acciones o tres botones de feedback como ley de producto. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CONVERSATION-RESPONSE-001-USE-COPY-01 | Aquí va la respuesta | Contestación real a la consulta | El Body es la respuesta, no una etiqueta de prototipo. |
| CONVERSATION-RESPONSE-001-USE-COPY-02 | Tabla | Distribución de facturas del periodo | El Title distingue el resultado; Badge aporta tipo. |
| CONVERSATION-RESPONSE-001-USE-COPY-03 | Crear / Añadir genérico | Crear indicador / Agregar a dashboard | La etiqueta anticipa una operación real sobre ese resultado. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CONVERSATION-RESPONSE-001-USE-STATE-01 | Respuesta recibida | El host aporta Body real con autoría definida. | No mostrar texto de demostración como respuesta de servicio. |
| CONVERSATION-RESPONSE-001-USE-STATE-02 | Resultado referenciado | Preview identifica un documento/tabla relacionado. | No crea apertura automática ni toma foco. |
| CONVERSATION-RESPONSE-001-USE-STATE-03 | Acción sobre resultado | Un control explícito inicia crear indicador, descargar u otra operación real. | Aplicar estados propios de Button/Icon Button y resultado del host. |
| CONVERSATION-RESPONSE-001-USE-STATE-04 | Feedback | Una acción registra valoración o copia según callback real. | Separar confirmación de éxito de la acción. |
| CONVERSATION-RESPONSE-001-USE-STATE-05 | Región vacía | Desaparece del flujo cuando no aporta contenido. | No dejar huecos para Slots omitidos. |
| CONVERSATION-RESPONSE-001-USE-STATE-06 | Error / respuesta parcial | El host explica qué puede concluirse y qué falta. | No fabricar éxito, documento o certeza por usar una tarjeta visual. |

#### Comportamiento que ya ofrece la implementación

El host aporta el contenido y los callbacks. Preview es informativo, no enlace ni control para abrir un documento. animateAgent es optativo y está apagado por defecto. Una región vacía desaparece del flujo; los botones siguen sus estados oficiales.

#### Teclado, foco y acceso

Artículo identificado por el agente, personaje decorativo y controles con nombre. No anunciar el éxito de valoración o copia antes de ejecutar su efecto ni mover foco a una confirmación rutinaria. Mantener identidad, personaje y categoría coherentes.

### Patrones de producto

<a id="conversation-response-001-pattern-01"></a>

#### CONVERSATION-RESPONSE-001-PATTERN-01 · Respuesta con una tabla entregada

**Cuándo usar.** La consulta produce una explicación y un resultado tabular.

**Antes de interactuar.** Definir el agente correcto, redactar la respuesta en Body y nombrar el Preview con el objeto y periodo.

**Interacción.** Mostrar Title y Badge en una fila; ofrecer una acción explícita del host si se puede abrir en el visor.

**Resultado.** La persona comprende la contestación y distingue leer el resultado de operar sobre él.

**Error y recuperación.** Si no se generó la tabla, no renderizar un Preview ficticio; explicar la respuesta parcial y recuperación.

**Teclado y foco.** Preview sigue informativo; la acción de abrir/descargar es el control alcanzable por teclado.

**Evita.** Hacer clicable toda la tarjeta sin nombre/acción pública o poner los botones antes de la respuesta.

<a id="conversation-response-001-pattern-02"></a>

#### CONVERSATION-RESPONSE-001-PATTERN-02 · Crear un indicador y valorar la respuesta

**Cuándo usar.** Un resultado puede convertirse en indicador y la persona puede dar feedback.

**Antes de interactuar.** Separar Additional actions de Feedback actions y definir callbacks, alcance y permisos reales.

**Interacción.** Crear indicador inicia una operación sobre el resultado; Me gusta evalúa la respuesta y Copiar actúa sobre texto determinado.

**Resultado.** Cada acción comunica su propio resultado sin cambiar la autoría o el texto de la contestación.

**Error y recuperación.** Ante fallo de creación, mantener respuesta y resultado para recuperar; no marcar valoración como guardado de negocio.

**Teclado y foco.** Mantener un orden de lectura Body, resultados, contexto y acciones; el host gestiona foco en diálogos externos.

**Evita.** Usar varias Primary competidoras, confundir feedback con aprobación de datos o inventar servicios por mostrar botones.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CONVERSATION-RESPONSE-001-USE-LAYOUT-01 | Orden | Primero contestación, luego resultados y contexto, después operaciones pertinentes. | No dispersar la respuesta entre controles sin lectura coherente. |
| CONVERSATION-RESPONSE-001-USE-LAYOUT-02 | Cantidades | Los Slots permiten los resultados y acciones realmente necesarios. | No reproducir todas las cantidades de la muestra por rutina. |
| CONVERSATION-RESPONSE-001-USE-LAYOUT-03 | Ancho | Titles largos conservan lectura; Badge sigue asociado en la misma fila con layout válido. | No empujar el Badge a una semántica distinta para resolver falta de ancho. |
| CONVERSATION-RESPONSE-001-USE-LAYOUT-04 | Identidad | Personaje y categoría siguen el agente; el tema de producto no lo recolorea. | No usar animación como sustituto de un estado textual. |
| CONVERSATION-RESPONSE-001-USE-LAYOUT-05 | Acciones | Los hijos oficiales conservan sus recetas y foco. | No modificar el auxiliar privado de copia como si fuera un nuevo componente público. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Respuesta real, datos, lectura semántica del Body, resultados, permisos, creación de indicadores, valoración, copia y estado accesible.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `agent` | Opcional: `keyof typeof category` | BENI o NAVI (mayúsculas en la API); conservar personaje y categoría del agente elegido. |
| `animateAgent` | Opcional: `boolean` | Activa el ciclo del personaje; false por defecto, respetar movimiento reducido. |
| `body` | Requerida en su caso: `ReactNode` | Slot principal de respuesta con contenido semántico aportado por el host. |
| `previews` | Opcional: `ReactNode` | Slot de resultados informativos; el auxiliar Preview no navega ni toma foco. |
| `secondaryContent` | Opcional: `ReactNode` | Contexto complementario después de la respuesta, no la contestación esencial. |
| `additionalActions` | Opcional: `ReactNode` | Acciones sobre el resultado, con jerarquía y efecto explícitos. |
| `feedbackActions` | Opcional: `ReactNode` | Controles para valorar/copiar, separados de operaciones de negocio. |
| `showPreviews` | Opcional: `boolean` | Visibilidad de la región, sin borrar los datos que mantiene el host. |
| `showSecondaryContent` | Opcional: `boolean` | Visibilidad del complemento; lo esencial debe estar en Body. |
| `showAdditionalActions` | Opcional: `boolean` | Controla acciones de resultado, no las de feedback. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |
| `title` | Requerida en su caso: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **29 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `badge/border/width-regular` | Geometría y separación de receta. |
| `badge/color/bg/subtle` | Roles de contenido/estado/superficie. |
| `badge/color/icon/subtle` | Roles de contenido/estado/superficie. |
| `badge/color/stroke/subtle` | Roles de contenido/estado/superficie. |
| `badge/color/text/primary` | Roles de contenido/estado/superficie. |
| `badge/font/family` | Escala y tipografía de receta. |
| `badge/font/label-style` | Escala y tipografía de receta. |
| `badge/font/letter-spacing` | Escala y tipografía de receta. |
| `badge/font/line-height-medium` | Escala y tipografía de receta. |
| `badge/font/size` | Escala y tipografía de receta. |
| `badge/radius/container` | Geometría y separación de receta. |
| `badge/size/height-medium` | Geometría y separación de receta. |
| `badge/size/icon-regular` | Geometría y separación de receta. |
| `badge/spacing/compact` | Geometría y separación de receta. |
| `badge/spacing/inline` | Geometría y separación de receta. |
| `conversation-response/color/bg/preview` | Roles de contenido/estado/superficie. |
| `conversation-response/color/border/preview` | Roles de contenido/estado/superficie. |
| `conversation-response/color/text/primary` | Roles de contenido/estado/superficie. |
| `conversation-response/font/bold` | Escala y tipografía de receta. |
| `conversation-response/font/family` | Escala y tipografía de receta. |
| `conversation-response/font/line-height-preview-title` | Escala y tipografía de receta. |
| `conversation-response/font/size-preview-title` | Escala y tipografía de receta. |
| `conversation-response/font/tracking` | Escala y tipografía de receta. |
| `conversation-response/radius/preview` | Geometría y separación de receta. |
| `conversation-response/size/preview-icon` | Geometría y separación de receta. |
| `conversation-response/spacing/inset` | Geometría y separación de receta. |
| `conversation-response/spacing/none` | Geometría y separación de receta. |
| `conversation-response/spacing/stack` | Geometría y separación de receta. |
| `conversation-response/stroke/preview` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **CONVERSATION-RESPONSE-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat, characters, chat-document-viewer.

## Uso sin backend

Alterna BENI y NAVI y acciona los controles de resultado y valoración. Preview presenta título y Badge en una fila. El título ocupa el ancho restante y puede crecer en altura.

```tsx
'use client';

import { ThumbsDownIcon } from '@phosphor-icons/react/dist/csr/ThumbsDown';
import { ThumbsUpIcon } from '@phosphor-icons/react/dist/csr/ThumbsUp';
import { useState } from 'react';
import { Button, ConversationResponse, ConversationResponseCopyIcon, ConversationResponsePreview, IconButton } from '@/index';

export function ConversationResponseExample() {
  const [agent, setAgent] = useState<'BENI' | 'NAVI'>('BENI');
  const [showPreviews, setShowPreviews] = useState(true);
  const [showSecondaryContent, setShowSecondaryContent] = useState(true);
  const [showAdditionalActions, setShowAdditionalActions] = useState(true);
  const [feedback, setFeedback] = useState('');
  return <div className="grid gap-4">
    <div className="flex flex-wrap gap-4">
      <label className="flex items-center gap-2">
        Agente de respuesta
        <select value={agent} onChange={event => setAgent(event.target.value === 'NAVI' ? 'NAVI' : 'BENI')}>
          <option>BENI</option><option>NAVI</option>
        </select>
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={showPreviews} onChange={event => setShowPreviews(event.target.checked)}/>
        Mostrar previews
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={showSecondaryContent} onChange={event => setShowSecondaryContent(event.target.checked)}/>
        Mostrar contenido secundario
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={showAdditionalActions} onChange={event => setShowAdditionalActions(event.target.checked)}/>
        Mostrar acciones adicionales
      </label>
    </div>
    <ConversationResponse agent={agent} showPreviews={showPreviews} showSecondaryContent={showSecondaryContent}
      showAdditionalActions={showAdditionalActions}
      body={<p>Aquí es donde va la respuesta de {agent === 'BENI' ? 'Beni' : 'NAVI'}</p>}
      previews={<ConversationResponsePreview title="Distribución de facturas de personas físicas con IVA retenido en marzo 2025"/>}
      secondaryContent={<p>Esta solicitud puede convertirse en un indicador. ¿Deseas que lo creemos?</p>}
      additionalActions={<>
        <Button variant="primary" size="small" label="Crear indicador" onClick={() => setFeedback('Crear indicador')}/>
        <Button variant="secondary" size="small" label="Agregar a dashboard" onClick={() => setFeedback('Agregar a dashboard')}/>
      </>}
      feedbackActions={<>
        <IconButton variant="ghost" size="small" label="Me gusta" icon={ThumbsUpIcon} onClick={() => setFeedback('Me gusta')}/>
        <IconButton variant="ghost" size="small" label="No me gusta" icon={ThumbsDownIcon} onClick={() => setFeedback('No me gusta')}/>
        <IconButton variant="ghost" size="small" label="Copiar respuesta" icon={ConversationResponseCopyIcon}
          onClick={() => setFeedback('Copiar respuesta')}/>
      </>}/>
    <output aria-label="Resultado de la acción de respuesta">{feedback}</output>
  </div>;
}
```

Ejemplo compilado en [examples/conversation-response.tsx](../../src/examples/conversation-response.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [conversation-response.tsx](../../src/components/conversation-response.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ConversationResponseProps {
  agent?: keyof typeof category;
  animateAgent?: boolean;
  body: ReactNode;
  previews?: ReactNode;
  secondaryContent?: ReactNode;
  additionalActions?: ReactNode;
  feedbackActions?: ReactNode;
  showPreviews?: boolean;
  showSecondaryContent?: boolean;
  showAdditionalActions?: boolean;
  className?: string;
}

export interface ConversationResponsePreviewProps {
  title: string;
}

export type ConversationResponseCopyIconProps = IconProps;
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ConversationResponse: {
  agent = 'BENI', animateAgent = false, body, previews, secondaryContent, additionalActions, feedbackActions,
  showPreviews = true, showSecondaryContent = true, showAdditionalActions = true, className,
}: ConversationResponseProps
ConversationResponsePreview: {title}: ConversationResponsePreviewProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Cinco Slots nativos editables desde una instancia vinculada. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [conversation-response.contract.v1.0.0.md](../../../../specs/components/conversation-response.contract.v1.0.0.md) · SHA-256 `3933ae2ec04c47725fdb7e6ce08f3a10b02b036345169efdbe667b813b32a5fd`.
- [conversation-response.preview-layout.amendment.v1.0.0.md](../../../../specs/components/conversation-response.preview-layout.amendment.v1.0.0.md) · SHA-256 `f6afc30c9a91ffbd89522cc76180e44500c050dc087fc86a2dd76cf21309569e`.
- [conversation-response.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/conversation-response.contextual-usage.amendment.v1.0.0.md) · SHA-256 `b90becb73ce34a3288612b9ded7b012548fe7ba206e6a76f970e56667ae74732`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/conversation-preview-chat-history.web.2026-12-04.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
