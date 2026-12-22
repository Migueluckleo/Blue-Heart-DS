---
contract_schema: "sdd-project/0.2"
contract_id: "FILE-UPLOAD-001"
amendment_id: "FILE-UPLOAD-CONTEXTUAL-USAGE-001"
name: "File Upload · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/file-upload.contract.v1.0.0.md"
base_contract_id: "FILE-UPLOAD-001"
applies_to: ["FILE-UPLOAD-001"]
related_components: ["LINEAR-PROGRESS-001", "LOADER-001", "INLINE-NOTIFICATION-001"]
pattern_ids: ["FILE-UPLOAD-001-PATTERN-01", "FILE-UPLOAD-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# File Upload · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](file-upload.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.capture-and-flows.amendment.v1.0.0.md).

## Guía semántica normativa

Recibir una selección de archivos del dispositivo y comunicar su validación y resultado.

Usar cuando se necesita un archivo real. Ofrecer selector además de arrastre. Un enlace de descarga y un Preview de documento resuelven intenciones distintas.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| FILE-UPLOAD-001-USE-INTENT-01 | Importar un archivo del dispositivo | File Upload | La tarea comienza con una selección local que el host debe validar y transferir. |
| FILE-UPLOAD-001-USE-INTENT-02 | Adjuntar dentro de una conversación | Herramienta de Composer y flujo del host | El selector puede reutilizarse en el flujo, sin sustituir la anatomía de Composer. |
| FILE-UPLOAD-001-USE-INTENT-03 | Descargar un resultado | Button o acción del visor | La dirección de transferencia y los permisos son distintos. |
| FILE-UPLOAD-001-USE-INTENT-04 | Leer un documento ya entregado | Chat Document Viewer | El archivo ya existe; no pedir elegirlo otra vez. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| FILE-UPLOAD-001-USE-PART-01 | Zona de selección | Explica que puede arrastrarse o elegirse un archivo. | No hacer del arrastre la única ruta. |
| FILE-UPLOAD-001-USE-PART-02 | Icono y texto principal | Reconocen la entrada de archivo; la etiqueta identifica el propósito. | No prometer almacenamiento al seleccionar. |
| FILE-UPLOAD-001-USE-PART-03 | Formats | Texto de extensiones y límite realmente admitidos. | No tratarlo como validación ejecutable. |
| FILE-UPLOAD-001-USE-PART-04 | Button opcional | Secondary Small ofrece la vía explícita del selector. | No cambiar a Primary para simular progreso. |
| FILE-UPLOAD-001-USE-PART-05 | Supporting text | Ayuda previa o explicación del resultado/rechazo según contexto. | No omitir por qué se rechazó el archivo. |
| FILE-UPLOAD-001-USE-PART-06 | Riel de éxito | Linear Progress success, large y 100, sin Header. | No usarlo como progreso ficticio durante la selección. |

### Variantes, tamaños, superficie e iconos

Seis estados: default, hover, focus, error, success y disabled. No hay tamaño por severidad. Zona con texto de formatos; Button Secondary Small opcional. En success se reutiliza Linear Progress success/large/100 con Header oculto. XLS/XLSX/CSV y 50 MB son ejemplos editables.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| FILE-UPLOAD-001-USE-CONFIG-01 | Selección única | multiple=false: un archivo por intento y se entrega el primero. | No anunciar que se importaron todos si se arrastraron varios. |
| FILE-UPLOAD-001-USE-CONFIG-02 | Selección múltiple | multiple=true cuando el flujo admite procesar un lote y explica límites. | No activar múltiples sin resultados y recuperación por archivo. |
| FILE-UPLOAD-001-USE-CONFIG-03 | accept | Filtra el selector nativo por formatos válidos del flujo. | No asumir que verifica contenido o un archivo arrastrado. |
| FILE-UPLOAD-001-USE-CONFIG-04 | formats | Especificar extensiones y límite acordados, por ejemplo CSV hasta el máximo real. | No conservar XLS/XLSX/CSV y 50 MB si el servicio no los admite. |
| FILE-UPLOAD-001-USE-CONFIG-05 | showButton=true | Hacer reconocible la selección explícita desde el dispositivo. | No asignarle la operación de confirmar importación final sin comunicarla. |
| FILE-UPLOAD-001-USE-CONFIG-06 | showHelper=true | Aclarar política, preparación o corrección antes del siguiente intento. | No ocultar el motivo esencial de un error. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| FILE-UPLOAD-001-USE-COPY-01 | Sube tu archivo | Importar catálogo de cuentas | Nombra el objetivo de negocio. |
| FILE-UPLOAD-001-USE-COPY-02 | Formato incorrecto | El archivo debe ser CSV; selecciona una versión compatible | Dice qué puede corregirse. |
| FILE-UPLOAD-001-USE-COPY-03 | Listo al seleccionar | Archivo seleccionado; pendiente de validar | Distingue presencia local de resultado confirmado. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| FILE-UPLOAD-001-USE-STATE-01 | default | La zona espera una selección. | Conservar formatos y ruta de selector disponibles. |
| FILE-UPLOAD-001-USE-STATE-02 | hover | Puntero o arrastre sobre default; anticipa una zona receptora. | No validar ni subir por entrar con el puntero. |
| FILE-UPLOAD-001-USE-STATE-03 | focus | Ubicación de teclado en el control de selección. | Mantener una vía equivalente al arrastre y no recortar el anillo. |
| FILE-UPLOAD-001-USE-STATE-04 | error | Selección rechazada o fallo que el host traduce al estado adecuado. | Nombrar causa y permitir corregir; no marcar error genérico para cualquier espera. |
| FILE-UPLOAD-001-USE-STATE-05 | success | Resultado confirmado del paso que el producto define como completado. | La entrega de onFiles no lo acredita; si aún falta procesar, comunicarlo aparte. |
| FILE-UPLOAD-001-USE-STATE-06 | disabled | La zona no acepta interacción en la fase actual. | Explicar requisito y conservar información útil sobre el intento. |

#### Comportamiento que ya ofrece la implementación

onFiles entrega archivos locales; no los sube ni confirma recepción remota. multiple=false conserva solo el primero. accept ayuda al selector, no valida por sí mismo un archivo arrastrado. La selección nativa se limpia para permitir elegir otra vez el mismo archivo. Drag de archivos da hover solo en estado default.

#### Teclado, foco y acceso

Selector nativo con nombre y descripción de formatos; arrastre complementario. Error y success tienen alert/status. El host comunica el motivo específico en el contexto; no hay prop libre para reemplazar todos los mensajes internos. Conservar las limitaciones cromáticas de la fuente.

### Patrones de producto

<a id="file-upload-001-pattern-01"></a>

#### FILE-UPLOAD-001-PATTERN-01 · Importación de un catálogo

**Cuándo usar.** La persona necesita importar un CSV desde su dispositivo.

**Antes de interactuar.** Explicar formato y máximo reales, usar accept como ayuda y definir si solo se admite un archivo.

**Interacción.** onFiles entrega el archivo al host. El producto valida formato/contenido antes de iniciar transferencia o procesamiento.

**Resultado.** Marcar success solo al alcanzar el resultado acordado; si falta revisar filas, explicar ese siguiente paso.

**Error y recuperación.** Conservar nombre y razón del rechazo, permitir elegir otra vez incluso el mismo archivo ya corregido.

**Teclado y foco.** La selección por teclado y el selector nativo deben estar disponibles; al volver del diálogo conservar ubicación lógica.

**Evita.** Tratar el arrastre válido como importación terminada o simular porcentaje con un temporizador.

<a id="file-upload-001-pattern-02"></a>

#### FILE-UPLOAD-001-PATTERN-02 · Lote de archivos

**Cuándo usar.** Se admite más de un archivo y puede haber resultados parciales.

**Antes de interactuar.** Activar multiple y establecer política de cantidad, duplicados y tipos; no confundir lote con un único riel de éxito.

**Interacción.** El host controla validación y transferencia de cada archivo y comunica qué elementos siguen pendientes.

**Resultado.** Mostrar un resumen con cantidades reales y acceso a los elementos rechazados.

**Error y recuperación.** Reintentar solo los fallidos si el servicio lo admite; no reenviar silenciosamente los ya aceptados.

**Teclado y foco.** Tras retirar un archivo, llevar el foco al elemento siguiente o a la selección de archivos.

**Evita.** Dar un success global si una parte del lote sigue fallida o prometer cancelación que no existe.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| FILE-UPLOAD-001-USE-LAYOUT-01 | Ancho de sección | La zona debe permitir leer formatos y propósito sin comprimir el texto. | No fijar el ancho del ejemplo como requisito universal. |
| FILE-UPLOAD-001-USE-LAYOUT-02 | Dentro de formulario | Ubicar junto al dato que completa; separar elegir archivo de Guardar formulario cuando haya dos fases. | No enviar accidentalmente el formulario al abrir el selector. |
| FILE-UPLOAD-001-USE-LAYOUT-03 | Estado largo | El motivo del rechazo puede crecer; permitir alto por contenido. | No esconder causa en un Tooltip. |
| FILE-UPLOAD-001-USE-LAYOUT-04 | Táctil | La vía de selector conserva equivalencia con drag and drop. | No pedir arrastrar desde una superficie donde ese gesto no es viable. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Formatos, tamaño máximo, cantidad, validación real, transferencia, permisos, reintento, cancelación y resultado confirmado.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Opcional: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `label` | Opcional: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `state` | Opcional: `FileUploadState` | Estado oficial descrito en la configuración de esta familia; no usar como resultado de negocio inventado. |
| `formats` | Opcional: `string` | Texto informativo sobre la política real. No implementa validación. |
| `supportingText` | Opcional: `string` | Ayuda exterior opcional; puede orientar la recuperación cuando falla. |
| `showButton` | Opcional: `boolean` | Añade el Button opcional de la receta; conservar su etiqueta y efecto de selección/reintento. |
| `showHelper` | Opcional: `boolean` | Visibilidad de la ayuda exterior; no esconder instrucciones indispensables. |
| `accept` | Opcional: `string` | Filtro del selector nativo; validar también los archivos recibidos por arrastre. |
| `multiple` | Opcional: `boolean` | Permite varios archivos; false entrega solo el primero. |
| `onFiles` | Opcional: `(files: File[]) => void` | Entrega File[] al anfitrión; no ejecuta una transferencia. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **52 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `button/border/width-regular` | Geometría y separación de receta. |
| `button/color/bg/secondary-default` | Roles de contenido/estado/superficie. |
| `button/color/stroke/brand` | Roles de contenido/estado/superficie. |
| `button/color/stroke/disabled` | Roles de contenido/estado/superficie. |
| `button/radius/container` | Geometría y separación de receta. |
| `button/size/height-small` | Geometría y separación de receta. |
| `button/spacing/md` | Geometría y separación de receta. |
| `button/spacing/xs` | Geometría y separación de receta. |
| `file-upload/border/focus-width` | Geometría y separación de receta. |
| `file-upload/border/width` | Geometría y separación de receta. |
| `file-upload/color/bg/default` | Roles de contenido/estado/superficie. |
| `file-upload/color/bg/disabled` | Roles de contenido/estado/superficie. |
| `file-upload/color/bg/hover` | Roles de contenido/estado/superficie. |
| `file-upload/color/icon/default` | Roles de contenido/estado/superficie. |
| `file-upload/color/icon/disabled` | Roles de contenido/estado/superficie. |
| `file-upload/color/icon/error` | Roles de contenido/estado/superficie. |
| `file-upload/color/icon/success` | Roles de contenido/estado/superficie. |
| `file-upload/color/stroke/default` | Roles de contenido/estado/superficie. |
| `file-upload/color/stroke/disabled` | Roles de contenido/estado/superficie. |
| `file-upload/color/stroke/error` | Roles de contenido/estado/superficie. |
| `file-upload/color/stroke/focus` | Roles de contenido/estado/superficie. |
| `file-upload/color/stroke/hover` | Roles de contenido/estado/superficie. |
| `file-upload/color/text/formats-default` | Roles de contenido/estado/superficie. |
| `file-upload/color/text/formats-error` | Roles de contenido/estado/superficie. |
| `file-upload/color/text/helper-default` | Roles de contenido/estado/superficie. |
| `file-upload/color/text/instruction-default` | Roles de contenido/estado/superficie. |
| `file-upload/color/text/link-default` | Roles de contenido/estado/superficie. |
| `file-upload/color/text/message-error` | Roles de contenido/estado/superficie. |
| `file-upload/color/text/message-success` | Roles de contenido/estado/superficie. |
| `file-upload/font/family` | Escala y tipografía de receta. |
| `file-upload/font/formats-tracking` | Escala y tipografía de receta. |
| `file-upload/font/letter-spacing` | Escala y tipografía de receta. |
| `file-upload/font/line-height-15p0` | Escala y tipografía de receta. |
| `file-upload/font/line-height-22p4` | Escala y tipografía de receta. |
| `file-upload/font/message-tracking` | Escala y tipografía de receta. |
| `file-upload/font/regular` | Escala y tipografía de receta. |
| `file-upload/font/semibold` | Escala y tipografía de receta. |
| `file-upload/font/size-10` | Escala y tipografía de receta. |
| `file-upload/font/size-12` | Escala y tipografía de receta. |
| `file-upload/font/size-14` | Escala y tipografía de receta. |
| `file-upload/radius/container` | Geometría y separación de receta. |
| `file-upload/radius/focus` | Geometría y separación de receta. |
| `file-upload/size/icon-32` | Geometría y separación de receta. |
| `file-upload/size/icon-40` | Geometría y separación de receta. |
| `file-upload/spacing/content` | Geometría y separación de receta. |
| `file-upload/spacing/helper` | Geometría y separación de receta. |
| `file-upload/spacing/none` | Geometría y separación de receta. |
| `file-upload/spacing/padding` | Geometría y separación de receta. |
| `file-upload/spacing/section` | Geometría y separación de receta. |
| `linear-progress/size/min-width` | Geometría y separación de receta. |
| `linear-progress/spacing/content` | Geometría y separación de receta. |
| `linear-progress/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **FILE-UPLOAD-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: linear-progress, loader, inline-notification.

## API tipada de referencia

```tsx
export interface FileUploadProps {
  id?: string;
  label?: string;
  state?: FileUploadState;
  formats?: string;
  supportingText?: string;
  showButton?: boolean;
  showHelper?: boolean;
  accept?: string;
  multiple?: boolean;
  onFiles?: (files: File[]) => void;
}
```

```tsx
export type FileUploadState = 'default' | 'hover' | 'focus' | 'error' | 'success' | 'disabled';
```

### Defaults observados en React

```tsx
FileUpload({ id, label = 'Seleccionar archivos', state = 'default',
  formats = 'Supported formats: XLS, XLSX or CSV · Max 50 MB', supportingText = 'Optional helper text',
  showButton = false, showHelper = true, accept, multiple = false, onFiles })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/file-upload.contract.v1.0.0.md` · SHA-256 `30bc060028616c419b828e453f0743210e8e744ad2c4988be8751b136b6ad5c4`.
- `implementations/web/src/components/file-upload.tsx` · SHA-256 `097c0d03d5ed2a45d7cf4cd57ac939b65e1053335097bbc6a6700578a3b9eba4`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
