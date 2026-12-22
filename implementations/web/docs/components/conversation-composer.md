# Conversation Composer · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CONVERSATION-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/conversation-composer.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Redactar un mensaje y ofrecer herramientas pertinentes al borrador.

Usar en conversación. Text Area captura un campo multilínea de formulario. El mensaje contextual del Composer se refiere a la redacción; un aviso de toda la sección puede necesitar Inline Notification.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CONVERSATION-001-USE-INTENT-01 | Redactar un mensaje en conversación | Conversation Composer | Combina entrada multilínea, herramientas y envío en una región. |
| CONVERSATION-001-USE-INTENT-02 | Capturar observaciones de un formulario | Text Area | Guardar la entidad y enviar un mensaje son flujos distintos. |
| CONVERSATION-001-USE-INTENT-03 | Mostrar texto ya enviado | User Message | El historial no debe parecer un borrador editable. |
| CONVERSATION-001-USE-INTENT-04 | Mostrar condiciones de toda la página | Inline Notification / texto de sección | El message del Composer se refiere a esta redacción, no a todo el producto. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CONVERSATION-001-USE-PART-01 | Entrada | Borrador controlado con nombre accesible y saltos de línea. | No usar placeholder como único nombre. |
| CONVERSATION-001-USE-PART-02 | Disclaimer | Ayuda persistente sobre el contexto de redacción. | No esconder una instrucción crítica tras una booleana sin alternativa. |
| CONVERSATION-001-USE-PART-03 | Message | Slot contextual opcional visible mediante showMessage. | No reemplazarlo por errores globales ajenos al borrador. |
| CONVERSATION-001-USE-PART-04 | Plus | Acciones extra fuera de Tools. | No duplicarlo dentro de la lista de herramientas. |
| CONVERSATION-001-USE-PART-05 | Tools | Slot secundario para Adjuntar/Micrófono u otras herramientas compatibles. | No insertar otra acción principal Enviar. |
| CONVERSATION-001-USE-PART-06 | Enviar | Icon Button Primary Small al final de la región. | No mostrar una herramienta sin callback como si estuviera operativa. |

### Variantes, tamaños, superficie e iconos

Un maestro, tres booleanas: showMessage=false, showDisclaimer=true y showExtraActions=true. Slots message y Tools abiertos e independientes. Plus queda fuera de Tools; Enviar al final usa Icon Button Primary Small. Herramientas secundarias Ghost Small; no duplicar la primaria.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CONVERSATION-001-USE-CONFIG-01 | showMessage=false / true | Mostrar una explicación contextual cuando existe contenido message pertinente. | No reservar un aviso vacío solo por activar la booleana. |
| CONVERSATION-001-USE-CONFIG-02 | showDisclaimer=true / false | Conservar orientación útil; ocultar solo si la información no es necesaria o queda disponible en el contexto. | No eliminar el único aviso que cambia la decisión de envío. |
| CONVERSATION-001-USE-CONFIG-03 | showExtraActions | Controla Plus; no elimina Tools ni Enviar. | No usarlo como interruptor de todas las acciones. |
| CONVERSATION-001-USE-CONFIG-04 | tools omitido | Se muestran herramientas estándar Adjuntar/Micrófono según callbacks. | No asumir que ya hay servicios de archivo o audio. |
| CONVERSATION-001-USE-CONFIG-05 | tools=null | El Slot queda vacío de forma intencional. | No interpretarlo como volver a defaults. |
| CONVERSATION-001-USE-CONFIG-06 | tools propio | Reemplaza herramientas por contenido compatible, conservando jerarquía secundaria. | No duplicar las estándar al reemplazar. |
| CONVERSATION-001-USE-CONFIG-07 | Callbacks ausentes | Cada control estándar correspondiente queda disabled. | No simular efectos con animación sin operación. |
| CONVERSATION-001-USE-CONFIG-08 | value vacío | No queda automáticamente disabled por la API. | El host valida el borrador y decide el tratamiento apropiado sin inventar una prop. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CONVERSATION-001-USE-COPY-01 | Escribe | Escribe tu requerimiento o necesidad | Placeholder orienta, mientras label conserva el nombre accesible. |
| CONVERSATION-001-USE-COPY-02 | Aviso global | Instrucción pertinente a esta redacción | Message no acumula condiciones de toda la plataforma. |
| CONVERSATION-001-USE-COPY-03 | Vacío enviado | Explica qué información necesita la consulta | La validación corresponde al producto, sin inventar una condición automática del componente. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CONVERSATION-001-USE-STATE-01 | Editar | onValueChange entrega el nuevo borrador. | El host actualiza value sin borrar saltos de línea. |
| CONVERSATION-001-USE-STATE-02 | Enter | Inserta una nueva línea nativa. | No documentar Enter como atajo universal de envío en esta API. |
| CONVERSATION-001-USE-STATE-03 | Enviar | onSend recibe el value actual sin validación o limpieza automáticas. | El host decide validez, ejecución, duplicados y cuándo limpiar. |
| CONVERSATION-001-USE-STATE-04 | Adjuntar | onAttach solicita el flujo de archivos del host. | No afirmar que por sí mismo abre, valida y sube un archivo. |
| CONVERSATION-001-USE-STATE-05 | Micrófono | onMicrophone solicita el flujo real de audio. | No asumir permisos ni grabación automática. |
| CONVERSATION-001-USE-STATE-06 | Acciones extra | onExtraActions aporta una operación real. | No confundir Plus con envío ni con una lista creada automáticamente. |
| CONVERSATION-001-USE-STATE-07 | Error | El flujo conserva el borrador y comunica corrección o reintento. | No borrar texto por una respuesta fallida ni inventar Loading en Icon Button. |

#### Comportamiento que ya ofrece la implementación

value es controlado y conserva saltos de línea nativos. Enter crea una nueva línea; no hay atajo universal de envío en esta API. Enviar llama onSend(value), sin borrar o validar el borrador. Sin callback se deshabilita cada control estándar correspondiente; vacío no significa automáticamente disabled.

#### Teclado, foco y acceso

Label asociado aunque visualmente oculto, Placeholder transitorio y disclaimer vinculado por aria-describedby. Instrucciones imprescindibles visibles. Los Slots conservan controles con nombre y foco; no anidar botones. Herramientas pueden envolver a 320 px sin perder Enviar.

### Patrones de producto

<a id="conversation-001-pattern-01"></a>

#### CONVERSATION-001-PATTERN-01 · Redactar, validar y enviar

**Cuándo usar.** La persona prepara una consulta con varias líneas.

**Antes de interactuar.** Configurar label, value y callbacks reales; definir qué constituye una consulta válida y cómo se evita repetirla.

**Interacción.** Enter conserva nueva línea. Enviar llama onSend(value); el host valida antes de ejecutar y conserva el borrador mientras no se confirme el paso pertinente.

**Resultado.** Añadir User Message cuando el flujo real lo determine y limpiar el borrador solo según esa política.

**Error y recuperación.** Ante fallo, mantener texto y una recuperación explícita; no afirmar que el componente ya lo envió o guardó.

**Teclado y foco.** Conservar foco de edición durante correcciones; moverlo solo por una transición solicitada y con destino lógico.

**Evita.** Asignar envío universal a Enter, duplicar la principal en Tools o borrar inmediatamente aunque falle la petición.

<a id="conversation-001-pattern-02"></a>

#### CONVERSATION-001-PATTERN-02 · Herramientas y contenido contextual

**Cuándo usar.** La conversación permite adjuntos y una herramienta adicional del producto.

**Antes de interactuar.** Distinguir Plus de Tools, conservar herramientas secundarias y definir si se usa el contenido estándar o un reemplazo.

**Interacción.** Adjuntar y Micrófono solicitan sus flujos reales. La persona puede volver al borrador sin perderlo.

**Resultado.** El host conserva recursos seleccionados y texto, explicando qué se enviará junto con la consulta.

**Error y recuperación.** Un permiso de audio denegado o un archivo rechazado se explica con recuperación sin borrar la redacción útil.

**Teclado y foco.** Los Slots alojan controles hermanos, no botones anidados; Tab llega a herramientas y Enviar en orden comprensible.

**Evita.** Prometer grabación por tener un micrófono, asumir upload automático o interpretar tools=null como defaults.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CONVERSATION-001-USE-LAYOUT-01 | Ancho reducido | Las herramientas pueden envolver según implementación, incluso en contexto de 320 px. | No perder Enviar ni superponerlo al texto. |
| CONVERSATION-001-USE-LAYOUT-02 | Multilínea | La entrada conserva saltos y acceso al contenido final. | No forzarla a una sola línea para imitar Search. |
| CONVERSATION-001-USE-LAYOUT-03 | Slots | Message y Tools son abiertos e independientes; Plus queda fuera de Tools. | No fijar cantidades del ejemplo. |
| CONVERSATION-001-USE-LAYOUT-04 | Jerarquía | Una principal al final y herramientas de apoyo. | No colorear varios iconos como Primary para expresar disponibilidad. |
| CONVERSATION-001-USE-LAYOUT-05 | Teclado | Foco de edición por clic/teclado y foco visible de los controles según sus familias. | No trasladar la regla de Focus de Button al borde de toda entrada editable. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Validación, envío, prevención de duplicados, limpiar solo cuando corresponda, adjuntos, permisos, grabación y resultado.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `value` | Requerida en su caso: `string` | Valor real gestionado por el anfitrión; conservarlo al cambiar presentación o volver de un error. |
| `onValueChange` | Requerida en su caso: `(value: string) => void` | Comunica la nueva entrada; el host actualiza valor, validación y persistencia. |
| `onSend` | Opcional: `(draft: string) => void` | Recibe el borrador actual; host valida, envía y decide cuándo limpiar. |
| `onExtraActions` | Opcional: `() => void` | Conecta Más acciones; sin callback el botón estándar está disabled. |
| `onAttach` | Opcional: `() => void` | Solicita adjuntar; no abre un servicio de archivos automáticamente. |
| `onMicrophone` | Opcional: `() => void` | Solicita función de micrófono; no concede permiso ni graba por sí solo. |
| `placeholder` | Opcional: `string` | Pista transitoria de formato o ejemplo; no reemplaza una etiqueta persistente. |
| `disclaimer` | Opcional: `string` | Ayuda persistente vinculada al campo; no ocultar instrucciones críticas. |
| `showDisclaimer` | Opcional: `boolean` | Visibilidad del aviso; conservar cualquier instrucción indispensable en contexto. |
| `showMessage` | Opcional: `boolean` | Visibilidad del Slot contextual del Composer; false por defecto. |
| `showExtraActions` | Opcional: `boolean` | Solo controla Plus; no elimina Tools o Enviar. |
| `message` | Opcional: `ReactNode` | Slot contextual opcional asociado al borrador, visible mediante showMessage. |
| `tools` | Opcional: `ReactNode` | Slot secundario: undefined activa Adjuntar/Micrófono de muestra; null vacío; contenido propio reemplaza los defaults. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **CONVERSATION-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: text-area, chat, inline-notification.

## Uso sin backend

Redacta varias líneas, muestra un aviso contextual y activa las herramientas. El resultado de cada acción es local a la muestra.

```tsx
'use client';

import { useState } from 'react';
import { Button, ConversationComposer } from '@/index';

export function ConversationComposerExample() {
  const [draft, setDraft] = useState('');
  const [result, setResult] = useState('');
  const [context, setContext] = useState(false);
  const [tools, setTools] = useState(true);
  return <div className="grid gap-4">
    <div className="flex flex-wrap gap-4">
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={context} onChange={event => setContext(event.target.checked)}/>
        Mostrar mensaje contextual
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={tools} onChange={event => setTools(event.target.checked)}/>
        Mostrar herramientas
      </label>
    </div>
    <ConversationComposer label="Mensaje de la conversación" value={draft} onValueChange={setDraft}
      showMessage={context} tools={tools ? undefined : null}
      message={<>
        <p className="bh-conversation-context min-w-0 flex-1">
          <strong>Alcanzaste tu límite mensual de créditos. </strong>Se renuevan el 1 de noviembre.
        </p>
        <Button variant="secondary" size="small" label="Default" onClick={() => setResult('Acción del aviso')}/>
      </>}
      onSend={value => setResult(value ? `Borrador recibido: ${value}` : 'Borrador vacío')}
      onExtraActions={() => setResult('Más acciones')}
      onAttach={() => setResult('Adjuntar archivo')}
      onMicrophone={() => setResult('Micrófono')}/>
    <output aria-label="Resultado de muestra" className="whitespace-pre-wrap break-words">{result}</output>
  </div>;
}
```

Ejemplo compilado en [examples/conversation-composer.tsx](../../src/examples/conversation-composer.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [conversation-composer.tsx](../../src/components/conversation-composer.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ConversationComposerProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  onSend?: (draft: string) => void;
  onExtraActions?: () => void;
  onAttach?: () => void;
  onMicrophone?: () => void;
  placeholder?: string;
  disclaimer?: string;
  showDisclaimer?: boolean;
  showMessage?: boolean;
  showExtraActions?: boolean;
  message?: ReactNode;
  /** Pass null for an empty Tools slot. Undefined shows the default controls. */
  tools?: ReactNode;
  className?: string;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ConversationComposer: {
  label, value, onValueChange, onSend, onExtraActions, onAttach, onMicrophone,
  placeholder = 'Escribe aquí tu requerimiento o necesidad',
  disclaimer = 'Te recomendamos revisar la información importante para asegurar un resultado óptimo',
  showDisclaimer = true, showMessage = false, showExtraActions = true,
  message, tools, className,
}: ConversationComposerProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. message y Tools admiten edición de composición en una instancia vinculada. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [conversation-composer.contract.v1.0.0.md](../../../../specs/components/conversation-composer.contract.v1.0.0.md) · SHA-256 `367ae518954a32096220d85ab21ea5cf57af1bab887d16916e72524b5660db8a`.
- [conversation-composer.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/conversation-composer.contextual-usage.amendment.v1.0.0.md) · SHA-256 `a561bcb5a7d1a0c252074d4103eb11604cbed52bc2d80d503d97cee289b8a00b`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/conversation-composer.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
