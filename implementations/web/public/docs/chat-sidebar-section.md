# Chat Sidebar Section · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHAT-SIDEBAR-SECTION-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chat-sidebar-section.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Agrupar filas relacionadas del panel bajo un título reconocible.

Usar para Fijados, Carpetas o Recientes. El encabezado orienta, no cambia automáticamente de vista ni ejecuta la acción de todas sus filas.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-INTENT-01 | Agrupar conversaciones o herramientas relacionadas | Chat Sidebar Section | Un título ordena una lista vertical dentro del Panel. |
| CHAT-SIDEBAR-SECTION-001-USE-INTENT-02 | Cambiar de vista del lateral | Chat Rail Item | Es selección persistente de módulo, no agrupación de filas. |
| CHAT-SIDEBAR-SECTION-001-USE-INTENT-03 | Abrir una conversación | Chat History Item | La fila aporta selección, fecha, novedades y acciones locales. |
| CHAT-SIDEBAR-SECTION-001-USE-INTENT-04 | Ejecutar una herramienta o expandir carpeta | Chat Tool Item | Su acción/expansión se define por el producto. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-PART-01 | Title | Nombre del grupo: Fijados, Carpetas o Recientes según contenido. | No usar el mismo título para grupos indistinguibles. |
| CHAT-SIDEBAR-SECTION-001-USE-PART-02 | Items | Slot vertical abierto con filas compatibles y orden real. | No copiar una cantidad fija de la muestra. |
| CHAT-SIDEBAR-SECTION-001-USE-PART-03 | Plus opcional | Ghost Small; aparece cuando existe onAdd. | No prometer creación de carpetas solo por mostrarlo. |
| CHAT-SIDEBAR-SECTION-001-USE-PART-04 | Sección h3 | Conserva nombre y nivel dentro del Panel. | No convertir el título en botón de expansión que no existe. |
| CHAT-SIDEBAR-SECTION-001-USE-PART-05 | Estados de fila | Pertenecen a History Item o Tool Item, no al contenedor. | No usar un color de sección para simular selected de todos. |

### Variantes, tamaños, superficie e iconos

Un componente con título y acción opcional. Items es Slot vertical abierto; la cantidad de la muestra no limita filas. Plus pertenece a la sección cuando existe onAdd, con Icon Button Ghost Small.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-01 | Con onAdd | La sección admite una operación contextual de agregar o abrir su flujo. | No dejar el botón con un efecto ficticio. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-02 | Sin onAdd | No se muestra Plus. | No crear un botón disabled adicional como supuesto default. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-03 | children con History Items | Agrupación de conversaciones reales. | No mezclar sus novedades con el uso del plan. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-04 | children con Tool Items | Herramientas o carpetas relacionadas con esa sección. | No asumir que la sección expande automáticamente todos los hijos. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-05 | Lista vacía | El host puede aportar una ausencia útil según tarea. | No insertar una conversación de ejemplo para llenar espacio. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-06 | 0..n filas | Cantidad determinada por contenido, no por la captura de Figma. | No recortar a dos filas como límite documental. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-07 | Orden | El host define fijados, recencia o criterio de la lista. | No mover filas solo por hover. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-COPY-01 | Sección | Recientes | Describe un criterio que la lista realmente cumple. |
| CHAT-SIDEBAR-SECTION-001-USE-COPY-02 | Agregar | Agregar en Carpetas, según nombre accesible de receta | La acción se asocia al grupo correcto. |
| CHAT-SIDEBAR-SECTION-001-USE-COPY-03 | Lista sin datos | Aún no hay conversaciones fijadas | Explica ausencia sin inventar contenido. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-STATE-01 | Sección disponible | El título identifica el conjunto de filas. | Mantener relación clara con el Panel activo. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-02 | Agregar solicitado | onAdd ejecuta o abre el flujo que el host define. | No equivale a un objeto ya creado. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-03 | Creación completada | El host incorpora el resultado a children. | Nombrar y ordenar el nuevo elemento según la política real. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-04 | Error de creación | Se conserva lista previa y una recuperación contextual. | No añadir una fila ficticia como éxito visual. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-05 | Fila seleccionada | El estado lo aporta el componente hijo. | No cambiar todas las filas por activar Plus. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-06 | Cambio de vista | El host actualiza grupos pertinentes del Panel. | Conservar borrador e identidad de conversación fuera de esta sección. |

#### Comportamiento que ya ofrece la implementación

children conserva orden y componentes oficiales. onAdd crea o abre la acción de esa sección según host; no se deduce creación remota de carpetas. Sin callback no se muestra Plus. El estado de las filas pertenece a cada átomo.

#### Teclado, foco y acceso

Sección con nombre y h3; la acción se nombra Agregar en Título. Mantener jerarquía de encabezados y no convertir el título en un botón de expansión no previsto.

### Patrones de producto

<a id="chat-sidebar-section-001-pattern-01"></a>

#### CHAT-SIDEBAR-SECTION-001-PATTERN-01 · Agrupar conversaciones recientes

**Cuándo usar.** El Panel muestra historial organizado por recencia.

**Antes de interactuar.** Nombrar Recientes, aportar History Items reales y conservar títulos completos, fecha y conversación seleccionada desde el host.

**Interacción.** La sección presenta orden; cada fila abre su conversación con su callback, sin que el encabezado la seleccione.

**Resultado.** El grupo sigue legible y la selección se mantiene en el History Item correcto.

**Error y recuperación.** Si no hay conversaciones, mostrar ausencia útil del producto en vez de una fila de demostración.

**Teclado y foco.** La sección es h3; filas y acciones mantienen recorrido de teclado sin otro foco en el título.

**Evita.** Convertir Recientes en un Tab, fijar dos filas por la maqueta o mover el plan dentro de Items.

<a id="chat-sidebar-section-001-pattern-02"></a>

#### CHAT-SIDEBAR-SECTION-001-PATTERN-02 · Agregar dentro de Carpetas

**Cuándo usar.** La sección permite iniciar la creación de una carpeta o agrupación real.

**Antes de interactuar.** Aportar onAdd y definir el flujo, nombre, validación y resultado; Plus no implementa almacenamiento.

**Interacción.** La acción abre o ejecuta la operación externa pertinente.

**Resultado.** Tras confirmación, el host actualiza children con la carpeta real y el orden correcto.

**Error y recuperación.** Un fallo conserva el conjunto anterior y explica qué puede repetirse; no crea un nombre fantasma.

**Teclado y foco.** El host orienta foco al formulario/nuevo elemento o de vuelta a Plus según el resultado.

**Evita.** Agregar un botón sin callback, confundir Plus con expandir todo o asumir creación remota instantánea.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-LAYOUT-01 | Panel | La sección vive dentro de Content y mantiene su ámbito local. | No reemplazar el Shell o el Rail con encabezados repetidos. |
| CHAT-SIDEBAR-SECTION-001-USE-LAYOUT-02 | Texto y filas | Permitir crecimiento y scroll del Panel para alcanzar todos los elementos. | No fijar el alto a la cantidad de la muestra. |
| CHAT-SIDEBAR-SECTION-001-USE-LAYOUT-03 | Acción contextual | Plus conserva escala Ghost Small de receta y nombre asociado al título. | No elevarlo a Primary para competir con Enviar. |
| CHAT-SIDEBAR-SECTION-001-USE-LAYOUT-04 | Foco | Título informativo, filas y acciones activables como controles hermanos. | No anidar botones dentro del título ni de otros botones. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Categorías, orden, contenido, creación, vacíos, permisos y actualización de datos.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `title` | Requerida en su caso: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `children` | Opcional: `ReactNode` | Slot Items con filas ordenadas del grupo; no incluye el plan global del Panel. |
| `onAdd` | Opcional: `() => void` | Acción contextual opcional; su presencia dibuja Plus con nombre accesible. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **CHAT-SIDEBAR-SECTION-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat-sidebar, chat-history-item, chat-tool-item.

## Uso sin backend

Composición y acciones de muestra del panel lateral.

```tsx
import { ChatHistoryItem, ChatSidebarSection } from '@/index';

export function ChatSidebarSectionExample() {
  return <div className="max-w-[232px]"><ChatSidebarSection title="Recientes">
    <ChatHistoryItem title="Reembolsos de gastos de viaje" updated="1 sem"/>
  </ChatSidebarSection></div>;
}
```

Ejemplo compilado en [examples/chat-sidebar-section.tsx](../../src/examples/chat-sidebar-section.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [chat-sidebar.tsx](../../src/components/chat-sidebar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ChatSidebarSectionProps {
  title: string;
  children?: ReactNode;
  onAdd?: () => void;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ChatSidebarSection: {title, children, onAdd}: ChatSidebarSectionProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **REQUIRED**. Región de contenido reemplazable. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [chat-sidebar-section.contract.v1.0.0.md](../../../../specs/components/chat-sidebar-section.contract.v1.0.0.md) · SHA-256 `43a939b8afab53df9c28d2f1270fee54e148669c370df5eac0e5ebb0c28dde34`.
- [chat-sidebar-section.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/chat-sidebar-section.contextual-usage.amendment.v1.0.0.md) · SHA-256 `9e344481913c0579591f9bf340153b754d4055eabd3e19b28876e4e0039f396a`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/chat-sidebar.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
