# Chat Tool Item · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHAT-TOOL-ITEM-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chat-tool-item.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Iniciar una herramienta o expandir una agrupación controlada por el producto.

Usar para Nuevo chat, carpetas o herramientas contextuales. Chat History Item representa una conversación existente; Chat Rail Item cambia una vista persistente del Rail.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-INTENT-01 | Iniciar una herramienta o nuevo chat | Chat Tool Item | La fila solicita una operación contextual, sin selected de historial. |
| CHAT-TOOL-ITEM-001-USE-INTENT-02 | Expandir una carpeta o agrupación | Chat Tool Item con expanded definido | El host aporta hijos y controla su visibilidad. |
| CHAT-TOOL-ITEM-001-USE-INTENT-03 | Abrir una conversación existente | Chat History Item | Tiene título, actualización, selección y novedades propias. |
| CHAT-TOOL-ITEM-001-USE-INTENT-04 | Abrir una vista del lateral | Chat Rail Item | La selección persistente corresponde a un módulo, no a una herramienta. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-PART-01 | Icono / leading | Pista de la operación; leading reemplaza el icono predeterminado. | No mostrar ambos como acciones distintas por accidente. |
| CHAT-TOOL-ITEM-001-USE-PART-02 | Label | Nombre comprensible de la herramienta o agrupación. | No usar un icono como única explicación de una tarea ambigua. |
| CHAT-TOOL-ITEM-001-USE-PART-03 | Caret | Aparece cuando expanded está definido y representa apertura real. | No usarlo para decorar Nuevo chat. |
| CHAT-TOOL-ITEM-001-USE-PART-04 | Principal | Botón que activa la operación del host. | No afirmar que crea un chat remoto por renderizar la fila. |
| CHAT-TOOL-ITEM-001-USE-PART-05 | Extra actions | Slot abierto fuera del botón principal. | No anidar botones ni propagar acciones locales al principal. |
| CHAT-TOOL-ITEM-001-USE-PART-06 | Ancho Fill | La fila usa el ancho del Panel según receta. | No escalar su contenido para llenar un espacio artificial. |

### Variantes, tamaños, superficie e iconos

Estados fuente default/hover/disabled. Icono intercambiable, etiqueta, caret opcional y Extra actions abierto. La fila hace Fill horizontal. expanded definido muestra el caret; no usarlo para decorar una acción sin expansión.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-CONFIG-01 | expanded omitido | Acción simple, sin caret de expansión. | No pasar false solo para dibujar una flecha decorativa. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-02 | expanded=false | Agrupación cerrada; el host mantiene sus hijos fuera de vista según patrón. | No asumir que el componente genera una lista de hijos. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-03 | expanded=true | Agrupación abierta de forma real. | No llamarlo selected ni conversación actual. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-04 | disabled=true | No permite activar la herramienta en esta condición. | Explicar requisito fuera del foco inaccesible del control. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-05 | Sin onActivate | El principal queda disabled por implementación. | No simular operatividad con un handler exterior. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-06 | leading propio | Reemplazo compatible del glyph con nombre y sentido conservados. | No introducir otro control dentro del botón. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-07 | extraActions | Operaciones locales sobre esa herramienta/carpeta. | No copiar una cantidad fija ni inventar menú por mostrar puntos. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-08 | icon oficial | Reconoce la acción dentro de la receta. | No intercambiar por un logo de producto para decorar. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-COPY-01 | Nuevo | Nuevo chat | La operación queda identificada. |
| CHAT-TOOL-ITEM-001-USE-COPY-02 | Carpeta con caret sin hijos | Nombre de carpeta con expansión real | El affordance exige contenido. |
| CHAT-TOOL-ITEM-001-USE-COPY-03 | No disponible | Explicación concreta de disponibilidad en el contexto | Un control gris no explica el requisito. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-STATE-01 | Default | Herramienta disponible si existe callback y no está disabled. | El texto anticipa la operación. |
| CHAT-TOOL-ITEM-001-USE-STATE-02 | Hover | Respuesta temporal de exploración. | No crear ni expandir por pasar el puntero. |
| CHAT-TOOL-ITEM-001-USE-STATE-03 | Focus | Navegación del botón real y acciones hermanas. | No inventar selected persistente para la fila. |
| CHAT-TOOL-ITEM-001-USE-STATE-04 | Disabled | Bloquea el principal por prop o callback ausente. | La explicación permanece accesible en el contexto. |
| CHAT-TOOL-ITEM-001-USE-STATE-05 | Expandir / contraer | El host modifica expanded y el contenido externo. | No equivale a abrir conversación ni a cargar resultados automáticamente. |
| CHAT-TOOL-ITEM-001-USE-STATE-06 | Acción extra | Se ejecuta aparte del principal. | Conservar contexto y foco si el elemento cambia o desaparece. |

#### Comportamiento que ya ofrece la implementación

El botón principal está disabled si disabled=true o no existe onActivate. leading puede reemplazar el icono; extraActions queda fuera del botón principal. Expanded comunica estado del host; no dibuja ni controla hijos de la carpeta automáticamente.

#### Teclado, foco y acceso

Nombre visible, estado expandido cuando aplica y acciones extra con nombres propios. No anidar botones o enlaces dentro del botón principal; mantener recorrido de teclado comprensible.

### Patrones de producto

<a id="chat-tool-item-001-pattern-01"></a>

#### CHAT-TOOL-ITEM-001-PATTERN-01 · Iniciar un nuevo chat

**Cuándo usar.** El lateral ofrece una acción para comenzar otra consulta.

**Antes de interactuar.** Usar label Nuevo chat, icono pertinente, expanded omitido y un callback real que maneje la conversación actual.

**Interacción.** Activar solicita el flujo; el host decide conservar borrador, confirmar salida o crear el nuevo contexto.

**Resultado.** La nueva conversación muestra su Standby/Composer real y el historial previo sigue accesible según producto.

**Error y recuperación.** Si se cancela o falla la operación, mantener la conversación y el borrador anteriores.

**Teclado y foco.** El host orienta foco al contexto nuevo o devuelve al disparador; la fila no crea una selección de Rail.

**Evita.** Añadir caret sin expansión, borrar el borrador por hover o afirmar creación remota por un callback vacío.

<a id="chat-tool-item-001-pattern-02"></a>

#### CHAT-TOOL-ITEM-001-PATTERN-02 · Carpeta con acciones locales

**Cuándo usar.** Una agrupación puede expandirse y renombrarse.

**Antes de interactuar.** Aportar expanded real y el contenido de hijos desde el host; Extra actions contiene controles separados para gestionar la carpeta.

**Interacción.** El principal alterna apertura; Renombrar inicia su propio flujo sin activar también el principal.

**Resultado.** Conservar nombre y orden de hijos; expanded solo refleja lo que está abierto.

**Error y recuperación.** Si renombrar falla, mantener el nombre válido previo y ofrecer corrección sin perder la lista.

**Teclado y foco.** No anidar botones; tras retirar la carpeta, llevar foco a un elemento vecino o al encabezado de sección apropiado.

**Evita.** Esperar hijos automáticos por expanded=true o usar selected para representar carpeta abierta.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-LAYOUT-01 | Ancho del Panel | Fill conserva una fila legible con Label y acciones. | No comprimir texto para hacer caber un número de iconos arbitrario. |
| CHAT-TOOL-ITEM-001-USE-LAYOUT-02 | Agrupación | Los hijos y su jerarquía viven en el host, con relación semántica real. | No tratar caret como implementación completa de árbol. |
| CHAT-TOOL-ITEM-001-USE-LAYOUT-03 | Controles hermanos | Principal y Extra actions tienen áreas y efectos separados. | No hacer que toda la fila exterior capture todos los clics. |
| CHAT-TOOL-ITEM-001-USE-LAYOUT-04 | Tema y disponibilidad | La receta conserva roles y disabled no expresa severidad. | No usar otro tema para resaltar la herramienta. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Operación, contenido de agrupación, permisos, disponibilidad y efectos de las acciones extra.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `icon` | Opcional: `Icon` | Swap de icono oficial con la identidad, peso y caja de la receta; no añade una acción nueva. |
| `leading` | Opcional: `ReactNode` | Contenido inicial que sustituye el glyph predeterminado; conservar nombre del botón. |
| `expanded` | Opcional: `boolean` | Definido muestra caret y aria-expanded; undefined representa una acción sin expansión. |
| `disabled` | Opcional: `boolean` | Bloquea la activación o entrada nativa donde lo define la API; explicar restricciones necesarias en contexto. |
| `onActivate` | Opcional: `() => void` | Activa el efecto del host; sin callback el botón principal se deshabilita. |
| `extraActions` | Opcional: `ReactNode` | Slot de acciones adicionales fuera del botón principal, con sus propios handlers. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **CHAT-TOOL-ITEM-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat-sidebar-section, chat-history-item, chat-rail-item.

## Uso sin backend

Composición y acciones de muestra del panel lateral.

```tsx
import { ChatToolItem } from '@/index';

export function ChatToolItemExample() {
  return <div className="max-w-[232px]"><ChatToolItem label="Nuevo chat" disabled/></div>;
}
```

Ejemplo compilado en [examples/chat-tool-item.tsx](../../src/examples/chat-tool-item.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [chat-sidebar.tsx](../../src/components/chat-sidebar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ChatToolItemProps {
  label: string;
  icon?: Icon;
  leading?: ReactNode;
  expanded?: boolean;
  disabled?: boolean;
  onActivate?: () => void;
  extraActions?: ReactNode;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ChatToolItem: {label, icon: Glyph = NotePencilIcon, leading, expanded, disabled, onActivate, extraActions}: ChatToolItemProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Región de contenido reemplazable. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [chat-tool-item.contract.v1.0.0.md](../../../../specs/components/chat-tool-item.contract.v1.0.0.md) · SHA-256 `369f4c685c50ed56d80c622700cb45861048ca4eea76e1c1fa9fee561ac04163`.
- [chat-tool-item.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/chat-tool-item.contextual-usage.amendment.v1.0.0.md) · SHA-256 `3cddc4ba98b6154d2ca0c7adabe4dbc3e1c7528d510f182b6da8bd1c9a00e293`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/chat-sidebar.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
