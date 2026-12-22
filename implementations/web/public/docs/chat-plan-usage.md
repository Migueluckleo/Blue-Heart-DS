# Chat Plan Usage · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHAT-PLAN-USAGE-001` · API local 0.1.0 · categoría conversación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chat-plan-usage.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Explicar cuánto se ha usado de un plan, con uso y límite comprensibles.

Usar para cuota o consumo del plan de IA. Linear Progress expresa avance de una operación; el consumo de cuota no significa una tarea completada.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-PLAN-USAGE-001-USE-INTENT-01 | Explicar cuota o consumo del plan | Chat Plan Usage | Relaciona uso real, límite y contexto del plan. |
| CHAT-PLAN-USAGE-001-USE-INTENT-02 | Medir una operación que debe terminar | Linear Progress | Tiene avance de proceso y resultado distintos del consumo. |
| CHAT-PLAN-USAGE-001-USE-INTENT-03 | Comunicar actividad sin total | Loader | No se conoce magnitud de trabajo completado. |
| CHAT-PLAN-USAGE-001-USE-INTENT-04 | Comprar o mejorar un plan | Flujo de producto con acciones explícitas | El medidor no calcula precio ni inicia facturación. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-PLAN-USAGE-001-USE-PART-01 | Plan | Nombre del plan real, no una tarifa inferida. | No copiar Pro Plan como identidad de cualquier cuenta. |
| CHAT-PLAN-USAGE-001-USE-PART-02 | Used / limit | Magnitudes reales de la misma unidad y periodo. | No mezclar consultas utilizadas con tokens disponibles. |
| CHAT-PLAN-USAGE-001-USE-PART-03 | Riel / anillo | Proporción del consumo, acotada visualmente a 100 por ciento. | No usarlo como carga animada. |
| CHAT-PLAN-USAGE-001-USE-PART-04 | Texto de cantidad | Conserva el consumo real aunque exceda el límite. | No ocultar excedente para que coincida con el riel acotado. |
| CHAT-PLAN-USAGE-001-USE-PART-05 | Descripción accesible | Permite conocer nombre, uso y límite en compacto. | No depender del arco o color como única información. |

### Variantes, tamaños, superficie e iconos

Dos modos: expanded con nombre/cantidad/barra/porcentaje y compact con anillo. La muestra 42/150=28% no fija la cuota. El arco compacto Figma conserva aproximadamente 75% como espécimen histórico; web usa la proporción del producto.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-PLAN-USAGE-001-USE-CONFIG-01 | mode=expanded | Lectura visible de nombre, cantidad, barra y porcentaje en Panel. | No convertir el bloque en botón por su espacio disponible. |
| CHAT-PLAN-USAGE-001-USE-CONFIG-02 | mode=compact | Resumen en Rail con anillo y descripción accesible completa. | No copiar la proporción ilustrativa histórica de Figma como dato real. |
| CHAT-PLAN-USAGE-001-USE-CONFIG-03 | used=0 | Uso conocido de cero en el periodo correcto. | No deducirlo de una consulta fallida. |
| CHAT-PLAN-USAGE-001-USE-CONFIG-04 | 0<used<limit | Proporción real por debajo del límite. | No incrementar por un temporizador. |
| CHAT-PLAN-USAGE-001-USE-CONFIG-05 | used=limit | La medida llega al límite real. | No decidir automáticamente bloqueo; esa política es del producto. |
| CHAT-PLAN-USAGE-001-USE-CONFIG-06 | used>limit | El texto conserva uso real y el riel se acota a 100 por ciento. | No presentar consumo menor para que quepa en el indicador. |
| CHAT-PLAN-USAGE-001-USE-CONFIG-07 | limit ausente / no positivo | La implementación comunica Límite sin definir. | No inventar un denominador o un porcentaje. |
| CHAT-PLAN-USAGE-001-USE-CONFIG-08 | Datos no finitos | La web normaliza esos valores, pero el producto debe explicar datos no disponibles. | No afirmar precisión de una consulta que falló. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-PLAN-USAGE-001-USE-COPY-01 | 42/150 sin unidad | 42 de 150 usos de IA, si esa es la unidad real | La cuota debe poder interpretarse. |
| CHAT-PLAN-USAGE-001-USE-COPY-02 | 75% de muestra | 28% cuando used=42 y limit=150 | El dato real gobierna la proporción web. |
| CHAT-PLAN-USAGE-001-USE-COPY-03 | 0 al fallar consulta | Uso no disponible en el contexto de producto | Ausencia de datos no prueba cero consumo. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-PLAN-USAGE-001-USE-STATE-01 | Datos disponibles | Nombre, uso y límite pertenecen al mismo contexto y periodo. | Mantener coherencia antes de calcular proporción. |
| CHAT-PLAN-USAGE-001-USE-STATE-02 | Cambio de consumo | El host actualiza used con datos reales. | No anunciar cada pequeña variación como alerta urgente. |
| CHAT-PLAN-USAGE-001-USE-STATE-03 | Umbral / agotamiento | Es una interpretación de la política de producto. | Explicar qué se permite y qué sigue disponible sin inferirlo del color. |
| CHAT-PLAN-USAGE-001-USE-STATE-04 | Límite no definido | No hay una proporción válida que mostrar. | Mantener información honesta y recuperación de datos si corresponde. |
| CHAT-PLAN-USAGE-001-USE-STATE-05 | Modo compacto | El texto visual se reduce, no el significado accesible. | Conservar nombre, unidad y valores en su descripción. |
| CHAT-PLAN-USAGE-001-USE-STATE-06 | Muestra Figma | Arco compacto aproximadamente 75 por ciento, distinto del 42/150=28 por ciento web. | Registrar la diferencia como espécimen histórico, no imitarla como consumo. |

#### Comportamiento que ya ofrece la implementación

used y limit son del host. Web normaliza datos no finitos, acota el riel a 100% y conserva el consumo real en texto; límite ausente/no positivo muestra Límite sin definir. No calcula facturación, bloqueos, renovación o mejora del plan.

#### Teclado, foco y acceso

Meter con nombre del plan, uso, límite y descripción numérica. Compact requiere esa información accesible, no solo el arco. No anunciar cada pequeño cambio como alerta ni usar color para explicar agotamiento.

### Patrones de producto

<a id="chat-plan-usage-001-pattern-01"></a>

#### CHAT-PLAN-USAGE-001-PATTERN-01 · Consumo visible en Panel y Rail

**Cuándo usar.** La misma cuenta muestra uso de IA en expandido y compacto.

**Antes de interactuar.** Obtener plan, used y limit del mismo periodo/unidad; no tomar cifras de la maqueta.

**Interacción.** En Panel mostrar 42 de 150 y 28 por ciento si esos son los valores reales; en Rail usar la misma proporción y descripción accesible.

**Resultado.** Al cambiar de modo, la información representa la misma cuenta y no reinicia consumo.

**Error y recuperación.** Si falta el límite, comunicar que no está definido y no dibujar un porcentaje fabricado.

**Teclado y foco.** El medidor es informativo; el foco sigue controles reales del lateral sin paradas por cada segmento.

**Evita.** Copiar el arco 75 por ciento de Figma para hacer coincidir el dibujo o convertir el anillo en un spinner de carga.

<a id="chat-plan-usage-001-pattern-02"></a>

#### CHAT-PLAN-USAGE-001-PATTERN-02 · Consumo por encima del límite

**Cuándo usar.** Un dato válido supera la cuota configurada.

**Antes de interactuar.** Conservar el valor real y consultar la política de producto antes de explicar bloqueo o excedentes.

**Interacción.** El riel queda acotado visualmente a 100, mientras el texto refleja, por ejemplo, 165 de 150 si esa es la medida recibida.

**Resultado.** La persona conoce el uso y las opciones reales que el producto ofrezca en otro control explícito.

**Error y recuperación.** Un error de consulta no se muestra como plan agotado o disponible; mantener un estado honesto de datos.

**Teclado y foco.** No crear una CTA implícita en el medidor; mejorar plan requiere nombre, destino y flujo externos.

**Evita.** Recortar used al límite también en texto o prometer que alcanzar 100 por ciento cancela automáticamente funciones.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-PLAN-USAGE-001-USE-LAYOUT-01 | Panel / Rail | Expanded prioriza lectura; compact conserva significado accesible. | No dar a los modos datos de periodos distintos. |
| CHAT-PLAN-USAGE-001-USE-LAYOUT-02 | Unidad y fecha | El host explica qué se cuenta y en qué periodo cuando es necesario. | No mezclar facturación, consumo técnico y número de mensajes. |
| CHAT-PLAN-USAGE-001-USE-LAYOUT-03 | Color | La proporción no adquiere severidad por elegir otro tema. | No usar rojo/verde fuera de la receta para inventar políticas. |
| CHAT-PLAN-USAGE-001-USE-LAYOUT-04 | Frontera de negocio | Facturación, renovación y restricciones viven fuera del componente. | No documentar un servicio de compra a partir del nombre Pro Plan. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Plan, unidad de consumo, uso real, límite válido, fecha de corte, excedentes y efectos sobre disponibilidad.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `plan` | Requerida en su caso: `string` | Nombre del plan, no una tarifa inferida. |
| `used` | Requerida en su caso: `number` | Consumo real no negativo; puede superar el límite en texto, con riel acotado. |
| `limit` | Requerida en su caso: `number` | Límite numérico positivo; ausencia lógica o inválido no permite inventar porcentaje. |
| `mode` | Opcional: `'expanded' \| 'compact'` | expanded para lectura visible; compact para el Rail con descripción accesible. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **CHAT-PLAN-USAGE-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat-sidebar, linear-progress.

## Uso sin backend

Composición y acciones de muestra del panel lateral.

```tsx
import { ChatPlanUsage } from '@/index';

export function ChatPlanUsageExample() {
  return <div className="flex max-w-[320px] items-start gap-4">
    <ChatPlanUsage plan="Pro Plan" used={42} limit={150}/>
    <ChatPlanUsage mode="compact" plan="Pro Plan" used={42} limit={150}/>
  </div>;
}
```

Ejemplo compilado en [examples/chat-plan-usage.tsx](../../src/examples/chat-plan-usage.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [chat-sidebar.tsx](../../src/components/chat-sidebar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface ChatPlanUsageProps {
  plan: string;
  used: number;
  limit: number;
  mode?: 'expanded' | 'compact';
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
ChatPlanUsage: {plan, used, limit, mode = 'expanded'}: ChatPlanUsageProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. El uso del plan tiene contenido fijo. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [chat-plan-usage.contract.v1.0.0.md](../../../../specs/components/chat-plan-usage.contract.v1.0.0.md) · SHA-256 `810c9bd6e72f46b3c463bead5e04afde3148b81ff4c2267a0b8a4721a4ebf865`.
- [chat-plan-usage.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/chat-plan-usage.contextual-usage.amendment.v1.0.0.md) · SHA-256 `76c411f420cca029e2431129618ec138a93c381c37cefd20c0fd2d16809d3fe2`.
- [contextual-use.conversation-and-documents.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md) · SHA-256 `2e1b2cf18adf29a8b26455d99c80eb11d7c0e69cc7c674454c9e2e564e6d8904`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/chat-sidebar.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
