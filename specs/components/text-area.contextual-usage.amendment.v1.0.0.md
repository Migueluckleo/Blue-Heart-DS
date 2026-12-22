---
contract_schema: "sdd-project/0.2"
contract_id: "TEXT-AREA-001"
amendment_id: "TEXT-AREA-CONTEXTUAL-USAGE-001"
name: "Text Area · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/text-area.contract.v1.0.0.md"
base_contract_id: "TEXT-AREA-001"
applies_to: ["TEXT-AREA-001"]
related_components: ["INPUT-001", "CONVERSATION-001", "APP-SHELL-001"]
pattern_ids: ["TEXT-AREA-001-PATTERN-01", "TEXT-AREA-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Text Area · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](text-area.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.capture-and-flows.amendment.v1.0.0.md).

## Guía semántica normativa

Capturar una respuesta de varias líneas con etiqueta persistente.

Usar para observaciones, justificaciones o descripción extensa. Input sirve a una línea; Conversation Composer sirve a redacción de mensajes con herramientas.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| TEXT-AREA-001-USE-INTENT-01 | Respuesta extensa de formulario | Text Area | La persona necesita varias líneas de contenido editable persistente. |
| TEXT-AREA-001-USE-INTENT-02 | Nombre o identificador breve | Input | No conviene una superficie multilínea para un dato de una línea. |
| TEXT-AREA-001-USE-INTENT-03 | Mensaje de conversación | Conversation Composer | El flujo incorpora envío, adjuntos y herramientas; Text Area no los implementa. |
| TEXT-AREA-001-USE-INTENT-04 | Comentario ya enviado | User Message o contenido de lectura | No presentar como editable un texto que ya forma parte del historial. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| TEXT-AREA-001-USE-PART-01 | Label persistente | Identifica qué se solicita y es obligatorio en la receta. | No confiar en el placeholder cuando el campo ya tiene valor. |
| TEXT-AREA-001-USE-PART-02 | Field | Contiene la respuesta y permite saltos de línea. | No confundir altura con longitud máxima. |
| TEXT-AREA-001-USE-PART-03 | Helper exterior | Aclara formato, propósito o corrección del dato. | No mostrar instrucciones contradictorias entre ayuda y error. |
| TEXT-AREA-001-USE-PART-04 | Counter | Hace visible un límite real del producto cuando se define. | No copiar 300 como una restricción global. |
| TEXT-AREA-001-USE-PART-05 | Notches | Detalle visual de la receta; resizable es una capacidad web explícita. | No prometer redimensionamiento solo porque aparece la muesca. |

### Variantes, tamaños, superficie e iconos

Ocho combinaciones state × value: default, focus, error y disabled, con vacío/valor. Label es obligatorio. Field de referencia 104 px; ancho y altura los decide el contexto. Helper y Counter son independientes. 300 es un ejemplo, no límite del sistema. Notches es parte visual de la receta; no demuestra que el resize esté activado en web, donde resizable inicia en false.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| TEXT-AREA-001-USE-CONFIG-01 | 104 px de referencia | Punto de partida visual para una respuesta corta de varias líneas. | No fijarlo como alto universal de todas las observaciones. |
| TEXT-AREA-001-USE-CONFIG-02 | fieldHeight mayor | Respuestas esperadas más extensas o revisión donde conviene leer más líneas. | No borrar o reducir el texto al cambiar altura. |
| TEXT-AREA-001-USE-CONFIG-03 | resizable=false | Composición estable por defecto; el área puede hacer scroll con contenido real. | No quitar acceso a líneas ocultas. |
| TEXT-AREA-001-USE-CONFIG-04 | resizable=true | El producto permite que la persona amplíe verticalmente el campo. | No exigir arrastrar para poder terminar la tarea. |
| TEXT-AREA-001-USE-CONFIG-05 | maxLength definido | Existe un límite de negocio conocido que se explica antes de alcanzarlo. | No elegir un máximo por apariencia del contador. |
| TEXT-AREA-001-USE-CONFIG-06 | showCounter=false | La cuenta no aporta a la tarea o el límite se explica por otra vía suficiente. | No ocultar una restricción inesperada. |
| TEXT-AREA-001-USE-CONFIG-07 | value / defaultValue | Controlado si el host conserva el borrador; defaultValue solo para valor inicial local. | No esperar que un defaultValue posterior reemplace el texto editado. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| TEXT-AREA-001-USE-COPY-01 | Descripción | Motivo de la corrección | La etiqueta define qué debe redactarse. |
| TEXT-AREA-001-USE-COPY-02 | Campo inválido | Explica qué dato debe corregirse en el comprobante | Orienta una acción, no solo colorea el campo. |
| TEXT-AREA-001-USE-COPY-03 | 0/300 de muestra | Máximo 600 caracteres, si ese es el límite real | El número procede de la política de producto y se mantiene coherente con maxLength. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| TEXT-AREA-001-USE-STATE-01 | default vacío | Disponible para comenzar a responder. | Mantener Label y ayuda útil sin contenido de muestra que parezca guardado. |
| TEXT-AREA-001-USE-STATE-02 | default con valor | El texto es la respuesta actual, no el placeholder. | Permitir releer y corregir sin reducirlo a una línea. |
| TEXT-AREA-001-USE-STATE-03 | focus | El cursor llega por clic o teclado y Enter añade una línea. | No enviar el formulario al pulsar Enter en este campo. |
| TEXT-AREA-001-USE-STATE-04 | error | El host detectó un problema concreto del contenido. | Conservar valor y vincular explicación; no sustituir el texto por el mensaje de error. |
| TEXT-AREA-001-USE-STATE-05 | disabled | No permite editar ni redimensionar. | Explicar la condición desde contenido alcanzable; no hacer depender la explicación del foco del control. |
| TEXT-AREA-001-USE-STATE-06 | Límite alcanzado | maxLength limita la entrada nativa. | Explicar el máximo real; no equiparar una cuenta alta con error si el valor sigue siendo válido. |

#### Comportamiento que ya ofrece la implementación

Admite valor controlado o defaultValue con estado local. maxLength limita entrada nativa; showCounter parte del hecho de que exista maxLength. fieldHeight no borra texto; resizable es optativo y se desactiva en disabled. No existe envío automático.

#### Teclado, foco y acceso

Asociar Label, ayuda y contador con el textarea. Error comunica aria-invalid y una corrección concreta; no borrar la respuesta. El foco de edición se obtiene por clic o teclado. Evitar anuncios por cada pulsación del contador.

### Patrones de producto

<a id="text-area-001-pattern-01"></a>

#### TEXT-AREA-001-PATTERN-01 · Justificar una corrección

**Cuándo usar.** Formulario de revisión que requiere explicar una modificación.

**Antes de interactuar.** Nombrar el campo Motivo de la corrección, definir obligatoriedad y límite real; colocar ayuda antes de guardar.

**Interacción.** La persona redacta varias líneas. El host mantiene value y valida al momento establecido por el formulario.

**Resultado.** Guardar conserva la respuesta y comunica el resultado de la operación; Text Area no envía por sí mismo.

**Error y recuperación.** Si falta una explicación suficiente, mostrar error asociado y mantener lo ya escrito para completarlo.

**Teclado y foco.** Tras un envío inválido, el formulario puede dirigir al primer problema; el cursor queda dentro del texto útil.

**Evita.** Cambiar a error solo por recibir foco o perder el texto tras fallar el guardado.

<a id="text-area-001-pattern-02"></a>

#### TEXT-AREA-001-PATTERN-02 · Revisar una respuesta extensa

**Cuándo usar.** Una observación larga necesita leerse y editarse en un área de trabajo estrecha.

**Antes de interactuar.** Elegir una altura que muestre contenido suficiente y decidir si se permite resize vertical; preservar las reglas de fila del formulario.

**Interacción.** Permitir scroll y saltos de línea; al aumentar el alto no alterar el valor ni modificar el límite.

**Resultado.** La persona puede revisar el final de la respuesta y continuar al siguiente control.

**Error y recuperación.** Un fallo de persistencia conserva todo el texto, incluida la parte fuera de la vista inicial.

**Teclado y foco.** Tab sale del campo; Enter permanece como nueva línea. No convertir ambos gestos en Enviar.

**Evita.** Resolver longitud de texto achicando tipografía o bloquear la lectura final con un alto fijo sin scroll.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| TEXT-AREA-001-USE-LAYOUT-01 | Una columna | La redacción extensa suele necesitar la anchura disponible de su sección. | No forzar tres áreas largas en una fila por simetría. |
| TEXT-AREA-001-USE-LAYOUT-02 | Fila con acción local | Alinear el botón con la caja del Field, sin sumar Label ni Helper. | No alinear al centro de toda la anatomía del campo. |
| TEXT-AREA-001-USE-LAYOUT-03 | Traducción y ayuda | Permitir crecimiento de la etiqueta y de la ayuda exterior. | No superponer el contador a un mensaje de corrección. |
| TEXT-AREA-001-USE-LAYOUT-04 | Contenido conservado | Cambiar tema, alto o ancho no cambia la respuesta. | No usar la geometría para recortar datos guardados. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Longitud aceptada, validación de negocio, persistencia, altura necesaria, scroll y regla de redimensionamiento.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Opcional: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `name` | Opcional: `string` | Nombre del campo para su integración en formulario; no sustituye Label. |
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `placeholder` | Opcional: `string` | Pista transitoria de formato o ejemplo; no reemplaza una etiqueta persistente. |
| `helperText` | Opcional: `string` | Ayuda o explicación de corrección asociada al control, con texto concreto. |
| `showHelper` | Opcional: `boolean` | Visibilidad de la ayuda exterior; no esconder instrucciones indispensables. |
| `showCounter` | Opcional: `boolean` | Visibilidad del contador; por defecto depende de que maxLength esté definido. |
| `maxLength` | Opcional: `number` | Límite real de caracteres del producto; no copiar un número de muestra como política global. |
| `required` | Opcional: `boolean` | Requisito real de captura; acompañar con la validación y explicación del producto. |
| `value` | Opcional: `string` | Valor real gestionado por el anfitrión; conservarlo al cambiar presentación o volver de un error. |
| `defaultValue` | Opcional: `string` | Valor inicial solo para modo no controlado; no sustituye actualizaciones posteriores de value. |
| `onValueChange` | Opcional: `(value: string) => void` | Comunica la nueva entrada; el host actualiza valor, validación y persistencia. |
| `state` | Opcional: `TextAreaState` | Estado oficial descrito en la configuración de esta familia; no usar como resultado de negocio inventado. |
| `fieldHeight` | Opcional: `number` | Altura del campo en px; probar contenido y scroll reales sin borrar el valor. |
| `resizable` | Opcional: `boolean` | Permite redimensionar verticalmente cuando el contexto lo admite; false por defecto. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **31 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `text-area/border/regular` | Geometría y separación de receta. |
| `text-area/color/bg/default` | Roles de contenido/estado/superficie. |
| `text-area/color/bg/disabled` | Roles de contenido/estado/superficie. |
| `text-area/color/icon/disabled` | Roles de contenido/estado/superficie. |
| `text-area/color/icon/error` | Roles de contenido/estado/superficie. |
| `text-area/color/icon/secondary-default` | Roles de contenido/estado/superficie. |
| `text-area/color/stroke/default` | Roles de contenido/estado/superficie. |
| `text-area/color/stroke/error` | Roles de contenido/estado/superficie. |
| `text-area/color/stroke/filled` | Roles de contenido/estado/superficie. |
| `text-area/color/stroke/focus` | Roles de contenido/estado/superficie. |
| `text-area/color/text/disabled` | Roles de contenido/estado/superficie. |
| `text-area/color/text/error` | Roles de contenido/estado/superficie. |
| `text-area/color/text/primary-default` | Roles de contenido/estado/superficie. |
| `text-area/color/text/secondary-default` | Roles de contenido/estado/superficie. |
| `text-area/font/bold` | Escala y tipografía de receta. |
| `text-area/font/family` | Escala y tipografía de receta. |
| `text-area/font/line-height-18p0` | Escala y tipografía de receta. |
| `text-area/font/line-height-22p4` | Escala y tipografía de receta. |
| `text-area/font/regular` | Escala y tipografía de receta. |
| `text-area/font/semibold` | Escala y tipografía de receta. |
| `text-area/font/size-12` | Escala y tipografía de receta. |
| `text-area/font/size-14` | Escala y tipografía de receta. |
| `text-area/font/tracking-12` | Escala y tipografía de receta. |
| `text-area/font/tracking-14` | Escala y tipografía de receta. |
| `text-area/radius/container` | Geometría y separación de receta. |
| `text-area/size/field-height` | Geometría y separación de receta. |
| `text-area/size/resize` | Geometría y separación de receta. |
| `text-area/spacing/none` | Geometría y separación de receta. |
| `text-area/spacing/padding-x` | Geometría y separación de receta. |
| `text-area/spacing/padding-y` | Geometría y separación de receta. |
| `text-area/spacing/sm` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **TEXT-AREA-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: input, conversation-composer, app-shell.

## API tipada de referencia

```tsx
export interface TextAreaProps {
  id?: string;
  name?: string;
  label: string;
  placeholder?: string;
  helperText?: string;
  showHelper?: boolean;
  showCounter?: boolean;
  maxLength?: number;
  required?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  state?: TextAreaState;
  fieldHeight?: number;
  resizable?: boolean;
  className?: string;
}
```

```tsx
export type TextAreaState = 'default' | 'focus' | 'error' | 'disabled';
```

### Defaults observados en React

```tsx
TextArea({ id, name, label, placeholder, helperText, showHelper = true, maxLength,
  showCounter = maxLength !== undefined, required = false, value, defaultValue = '', onValueChange,
  state = 'default', fieldHeight, resizable = false, className })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Huellas actualizadas el 22 de diciembre de 2026 a los bytes vigentes; las reglas de esta guía no cambian. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/text-area.contract.v1.0.0.md` · SHA-256 `4462e6f71b9e5371383f6ae604e7d1002af36f6743a33e94754a982b38b54d48`.
- `specs/patterns/forms.app-shell.amendment.v1.0.0.md` · SHA-256 `b7fdfdfacfff174dfb024e9bd397300aa5f48ea7fcae35977f05f3bc68b36788`.
- `implementations/web/src/components/text-area.tsx` · SHA-256 `53099d23193609908e97c26af5e5b1af208bd1aaeeba9930cd4d050d1dc5cbb6`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
