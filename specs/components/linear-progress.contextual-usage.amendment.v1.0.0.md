---
contract_schema: "sdd-project/0.2"
contract_id: "LINEAR-PROGRESS-001"
amendment_id: "LINEAR-PROGRESS-CONTEXTUAL-USAGE-001"
name: "Linear Progress Bar · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/linear-progress.contract.v1.0.0.md"
base_contract_id: "LINEAR-PROGRESS-001"
applies_to: ["LINEAR-PROGRESS-001"]
related_components: ["LOADER-001", "FILE-UPLOAD-001", "INLINE-NOTIFICATION-001"]
pattern_ids: ["LINEAR-PROGRESS-001-PATTERN-01", "LINEAR-PROGRESS-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Linear Progress Bar · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](linear-progress.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.feedback-and-help.amendment.v1.0.0.md).

## Guía semántica normativa

Comunicar el avance cuantificable o la fase indeterminada de un proceso real.

Usar cuando la longitud del riel ayuda a leer avance. Para actividad sin medida y sin necesidad de riel puede bastar Loader. Stepper nombra etapas; no es una barra porcentual.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-INTENT-01 | Medir una operación con total conocido | Linear Progress determinado | El valor puede justificarse con unidades completadas y total. |
| LINEAR-PROGRESS-001-USE-INTENT-02 | Actividad de total desconocido | Indeterminado o Loader según región | Se comunica espera sin una cifra inventada. |
| LINEAR-PROGRESS-001-USE-INTENT-03 | Marcar tareas secuenciales | Stepper | Las etapas tienen nombres y validación propia. |
| LINEAR-PROGRESS-001-USE-INTENT-04 | Mostrar uso de un plan | Chat Plan Usage | El consumo no finaliza al alcanzar la derecha del riel. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-PART-01 | Label y Header | Nombran proceso y alojan el valor visible cuando se muestran. | No dejar un encabezado vacío reservado al ocultarlo. |
| LINEAR-PROGRESS-001-USE-PART-02 | Riel | Representa una magnitud 0-100 o actividad indeterminada. | No animarlo como reloj de duración. |
| LINEAR-PROGRESS-001-USE-PART-03 | Value visible | Porcentaje o texto equivalente del avance real. | No mostrar una cifra que contradiga aria-valuenow. |
| LINEAR-PROGRESS-001-USE-PART-04 | Helper | Aporta unidad, alcance o corrección útil bajo el riel. | No depender del color para explicar una interrupción. |
| LINEAR-PROGRESS-001-USE-PART-05 | Tipo | Primary/success/warning/caution/error expresan condición del proceso. | No elegir tipo por el color de marca preferido. |

### Variantes, tamaños, superficie e iconos

Tamaños small/medium/large con riel 4/8/12 px y mínimo 120 px. Tipos primary, success, warning, caution y error; Caution es naranja y no se confunde con warning ámbar. Header, Label, Value y Helper son visibilidades independientes. Las muestras 0/25/50/75/100 no limitan los valores web. Propuesta: small para espacio compacto, medium para seguimiento de sección y large cuando la jerarquía del proceso lo necesita o lo fija File Upload. Un mayor grosor no significa mayor severidad.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-CONFIG-01 | small · riel 4 px | Seguimiento compacto dentro de una región con contexto claro. | No usarlo como separador decorativo. |
| LINEAR-PROGRESS-001-USE-CONFIG-02 | medium · riel 8 px | Seguimiento de sección con espacio para nombre, cifra y ayuda. | No suponer que más grosor significa más avance. |
| LINEAR-PROGRESS-001-USE-CONFIG-03 | large · riel 12 px | Proceso destacado o receta prescrita, como File Upload success. | No asignarlo a todos los errores por severidad. |
| LINEAR-PROGRESS-001-USE-CONFIG-04 | primary | Proceso en curso sin condición especial. | No usar success antes de confirmar el resultado. |
| LINEAR-PROGRESS-001-USE-CONFIG-05 | success | Final confirmado del paso representado. | No confundir 100 por ciento transferido con procesamiento final si todavía falta. |
| LINEAR-PROGRESS-001-USE-CONFIG-06 | warning | Advertencia ámbar del proceso que necesita comprensión o atención. | No sustituir el mensaje por el color. |
| LINEAR-PROGRESS-001-USE-CONFIG-07 | caution | Precaución naranja según la familia, distinta de warning. | No renombrarla como error ni fusionarla con warning. |
| LINEAR-PROGRESS-001-USE-CONFIG-08 | error | Fallo conocido que el host puede explicar. | No borrar el avance útil ni dejar una falsa espera continua. |
| LINEAR-PROGRESS-001-USE-CONFIG-09 | showHeader=false | La receta no necesita la fila superior; se retira completa. | No asumir que showLabel o showValue dejan un hueco reservado. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-COPY-01 | Cargando | Procesando comprobantes | Nombra la operación que se mide. |
| LINEAR-PROGRESS-001-USE-COPY-02 | 50% aislado | 2 de 4 comprobantes | Hace interpretable la cifra; el porcentaje calculado debe coincidir. |
| LINEAR-PROGRESS-001-USE-COPY-03 | Error | No se procesaron 2 comprobantes; revisa el detalle | Explica el alcance pendiente y la salida. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-STATE-01 | value finito | Porcentaje determinado y acotado a 0-100. | Calcularlo con datos reales y mantener unidad visible cuando ayuda. |
| LINEAR-PROGRESS-001-USE-STATE-02 | value omitido / no finito | Proceso indeterminado sin aria-valuenow. | No mostrar 0 por ciento como si se conociera el total. |
| LINEAR-PROGRESS-001-USE-STATE-03 | value=0 | Total conocido con ningún elemento completado. | Distinguirlo de desconocido o petición fallida. |
| LINEAR-PROGRESS-001-USE-STATE-04 | Avance parcial | Hay unidades efectivamente completadas. | Actualizar en incrementos útiles sin anuncios por cada mínimo cambio. |
| LINEAR-PROGRESS-001-USE-STATE-05 | value=100 | La medida llegó a su total. | Confirmar el resultado del paso y decidir si hay otra fase distinta. |
| LINEAR-PROGRESS-001-USE-STATE-06 | Fallo parcial | El proceso no pudo completar todo su alcance. | Explicar qué quedó y qué se puede reintentar; no reiniciar visualmente a cero sin motivo. |

#### Comportamiento que ya ofrece la implementación

value finito produce porcentaje determinado, acotado a 0-100. Omitirlo produce indeterminado, sin aria-valuenow. valueText aporta formato significativo, no cambia el número. Ocultar Header elimina la fila reservada, aunque Label o Value estuvieran activos.

#### Teclado, foco y acceso

Progressbar con nombre y valor real; explicar advertencias/fallos con texto y conservar avance alcanzado. No anunciar cada cambio mínimo. El indeterminado respeta movimiento reducido. Conservar roles y contraste de la fuente.

### Patrones de producto

<a id="linear-progress-001-pattern-01"></a>

#### LINEAR-PROGRESS-001-PATTERN-01 · Lote con total conocido

**Cuándo usar.** Se procesan cuatro comprobantes identificados.

**Antes de interactuar.** Definir cuándo una unidad cuenta como completada y qué ocurre con los fallos; nombre y total deben estar disponibles.

**Interacción.** Tras dos resultados confirmados, el host calcula 50 y puede mostrar 2 de 4 comprobantes en valueText.

**Resultado.** Al completar los cuatro, retirar la espera o presentar success según la receta; comunicar el resultado real.

**Error y recuperación.** Si dos fallan, conservar el detalle y una recuperación parcial válida; no afirmar éxito global por haber recibido las cuatro respuestas.

**Teclado y foco.** El progreso no recibe foco; el control de detalle o reintento lo recibe cuando la persona lo activa.

**Evita.** Incrementar value con un reloj o hacer que valueText diga 3 de 4 cuando el valor sigue en 50.

<a id="linear-progress-001-pattern-02"></a>

#### LINEAR-PROGRESS-001-PATTERN-02 · Fase de preparación sin total

**Cuándo usar.** Una importación primero analiza el archivo y luego conoce el número de elementos.

**Antes de interactuar.** Nombrar Preparando importación y omitir value; no escribir 0 por ciento antes de conocer la medida.

**Interacción.** El host cambia a determinado al disponer del total y explica la fase que ahora se mide.

**Resultado.** La persona distingue preparar, procesar y resultado; cada cifra tiene un denominador real.

**Error y recuperación.** Un fallo de análisis muestra el problema y retira la espera; puede permitir elegir otro archivo sin borrar lo recuperable.

**Teclado y foco.** No saltar el foco por cambiar de indeterminado a determinado; anunciar solo el cambio de fase útil.

**Evita.** Presentar la duración de análisis como una proporción del lote sin datos que la sustenten.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| LINEAR-PROGRESS-001-USE-LAYOUT-01 | Ancho | Conservar al menos 120 px de riel y una región donde las cifras se comprendan. | No comprimir hasta que los avances sean indistinguibles. |
| LINEAR-PROGRESS-001-USE-LAYOUT-02 | Header y ayuda | Permitir texto largo y reflujo; la unidad no debe perderse al estrechar. | No superponer valor con Label. |
| LINEAR-PROGRESS-001-USE-LAYOUT-03 | Varias operaciones | Cada riel requiere un nombre y alcance distinguibles. | No sumar porcentajes de tareas heterogéneas como total ficticio. |
| LINEAR-PROGRESS-001-USE-LAYOUT-04 | Temas y superficie | Respetar roles de tipo y contraste de fuente; las cuatro marcas no alteran el porcentaje. | No usar el color de tema para cambiar la condición del proceso. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Medición, total, estado confirmado, razón de la falla, reintento, visibilidad y texto como 2 de 4 archivos.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Opcional: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `helperText` | Opcional: `string` | Ayuda o explicación de corrección asociada al control, con texto concreto. |
| `value` | Opcional: `number` | Porcentaje real, no una fracción 0-1. Ausente/no finito produce indeterminado; se acota a 0-100. |
| `valueText` | Opcional: `string` | Formato accesible y visible del progreso, por ejemplo 2 de 4; debe coincidir con value. |
| `size` | Opcional: `LinearProgressSize` | Elegir uno de los tamaños oficiales por espacio y jerarquía del anfitrión; respetar recetas específicas. |
| `type` | Opcional: `LinearProgressType` | primary/progreso, success/final confirmado, warning/atención, caution/precaución o error/falla; explicar en texto. |
| `showLabel` | Opcional: `boolean` | Visibilidad del texto de etiqueta; mantener el nombre accesible. |
| `showValue` | Opcional: `boolean` | Muestra el valor o porcentaje visible; conservar nombre y valor accesibles del proceso. |
| `showHelperText` | Opcional: `boolean` | Controla la ayuda bajo el indicador; conservar explicación de advertencias y errores. |
| `showHeader` | Opcional: `boolean` | Retira toda la fila de título/valor sin dejar hueco; no elimina nombre accesible. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **22 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `linear-progress/color/indicator/error` | Roles de contenido/estado/superficie. |
| `linear-progress/color/indicator/primary` | Roles de contenido/estado/superficie. |
| `linear-progress/color/indicator/success` | Roles de contenido/estado/superficie. |
| `linear-progress/color/indicator/warning` | Roles de contenido/estado/superficie. |
| `linear-progress/color/text/default` | Roles de contenido/estado/superficie. |
| `linear-progress/color/text/helper` | Roles de contenido/estado/superficie. |
| `linear-progress/color/track/default` | Roles de contenido/estado/superficie. |
| `linear-progress/font/family` | Escala y tipografía de receta. |
| `linear-progress/font/letter-spacing` | Escala y tipografía de receta. |
| `linear-progress/font/line-height-16` | Escala y tipografía de receta. |
| `linear-progress/font/line-height-20` | Escala y tipografía de receta. |
| `linear-progress/font/size-12` | Escala y tipografía de receta. |
| `linear-progress/font/size-14` | Escala y tipografía de receta. |
| `linear-progress/font/style` | Escala y tipografía de receta. |
| `linear-progress/radius/track` | Geometría y separación de receta. |
| `linear-progress/size/height-large` | Geometría y separación de receta. |
| `linear-progress/size/height-medium` | Geometría y separación de receta. |
| `linear-progress/size/height-small` | Geometría y separación de receta. |
| `linear-progress/size/min-width` | Geometría y separación de receta. |
| `linear-progress/spacing/content` | Geometría y separación de receta. |
| `linear-progress/spacing/header` | Geometría y separación de receta. |
| `linear-progress/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **LINEAR-PROGRESS-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: loader, file-upload, inline-notification.

## API tipada de referencia

```tsx
export interface LinearProgressProps {
  id?: string;
  label: string;
  helperText?: string;
  /** Omit while the total is unknown. */
  value?: number;
  valueText?: string;
  size?: LinearProgressSize;
  type?: LinearProgressType;
  showLabel?: boolean;
  showValue?: boolean;
  showHelperText?: boolean;
  /** Collapse the reserved header when showing only the rail. */
  showHeader?: boolean;
  className?: string;
}
```

```tsx
export type LinearProgressType = 'primary' | 'success' | 'warning' | 'caution' | 'error';
```

```tsx
export type LinearProgressSize = 'small' | 'medium' | 'large';
```

### Defaults observados en React

```tsx
LinearProgress({ id, label, helperText, value, valueText, size = 'small', type = 'primary',
  showLabel = true, showValue = true, showHelperText = true, showHeader = true, className })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/linear-progress.contract.v1.0.0.md` · SHA-256 `6fc0673335dd42d7536f5fd4595084773e6df84bbde894d6e0be5b0bab2aa801`.
- `specs/foundations/caution.amendment.v1.0.0.md` · SHA-256 `7362d66d778d498eecb200c27f935c93306d2a61bcff0fc568243173e14091a1`.
- `implementations/web/src/components/linear-progress.tsx` · SHA-256 `8e9a45ed5d4f9cc046517eee75db769df24fa7253b7cdffe1d71395a5356eb05`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
