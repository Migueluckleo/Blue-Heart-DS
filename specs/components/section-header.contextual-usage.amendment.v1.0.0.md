---
contract_schema: "sdd-project/0.2"
contract_id: "SECTION-HEADER-001"
amendment_id: "SECTION-HEADER-CONTEXTUAL-USAGE-001"
name: "Section Header · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "SUPERSEDED"
superseded_by: "SECTION-HEADER-CONTEXTUAL-USAGE-002"
last_updated: "2026-12-17"
base_contract: "specs/components/section-header.contract.v1.0.0.md"
base_contract_id: "SECTION-HEADER-001"
applies_to: ["SECTION-HEADER-001"]
related_components: ["APP-SHELL-001", "HEADER-001", "BREADCRUMB-001", "INPUT-001"]
pattern_ids: ["SECTION-HEADER-001-PATTERN-01", "SECTION-HEADER-001-PATTERN-02"]
slot_applicability: "REQUIRED"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Section Header · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](section-header.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md).

## Guía semántica normativa

Orientar dentro de una sección y reunir sus metadatos, filtros y acciones.

Usar para el contexto local de página. Header es global; una fila de tabla tiene sus propias acciones. No repetir el título como Breadcrumb o como texto de cada filtro.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| SECTION-HEADER-001-USE-INTENT-01 | Orientar la tarea actual | Section Header | Nombra sección, contexto y controles locales relacionados. |
| SECTION-HEADER-001-USE-INTENT-02 | Identificar producto, empresa o cuenta | Header | Es contexto global y debe mantenerse separado. |
| SECTION-HEADER-001-USE-INTENT-03 | Mostrar ancestros de navegación | Breadcrumb dentro de su región | La ruta complementa el título; no lo sustituye. |
| SECTION-HEADER-001-USE-INTENT-04 | Presentar resumen o estado de un objeto | Metadata si es información / Body si necesita detalle | No convertir Metadata en una fila arbitraria de acciones. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| SECTION-HEADER-001-USE-PART-01 | Title | Nombre de página/sección, con headingLevel semántico. | No repetirlo en cada filtro ni elegir h1 por tamaño visual. |
| SECTION-HEADER-001-USE-PART-02 | Logo Beni opcional | Sustitución visual del título con arte sin firma 87×32. | No perder el nombre accesible title. |
| SECTION-HEADER-001-USE-PART-03 | Breadcrumb | Sitúa la tarea en una jerarquía real. | No inventar ancestros para decorar. |
| SECTION-HEADER-001-USE-PART-04 | Description | Explica propósito o alcance de lectura. | No repetir el título con más palabras. |
| SECTION-HEADER-001-USE-PART-05 | Metadata | Datos informativos: periodo, estado o fecha pertinentes. | No colocar aquí controles de negocio interactivos. |
| SECTION-HEADER-001-USE-PART-06 | Inputs y General actions | Dos Slots de control independientes, visibles dentro de la fila gobernada por showActions. | No asumir que ocultar acciones conserva automáticamente los Inputs. |

### Variantes, tamaños, superficie e iconos

Dos variantes: título de texto o logo Beni sin firma 87×32. title conserva el nombre accesible. Metadata, Inputs y General actions son tres Slots independientes y abiertos; cinco Inputs y dos acciones de la muestra no fijan cantidades. Cuatro visibilidades controlan Breadcrumb, Description, Metadata y acciones.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| SECTION-HEADER-001-USE-CONFIG-01 | Título de texto | Página reconocible por su tarea, como Comprobantes. | No usar un logo si elimina la orientación de la persona. |
| SECTION-HEADER-001-USE-CONFIG-02 | logoInsteadTitle=true | Contexto Beni que pide su marca, conservando title accesible. | No estirar ni añadir firma al arte de esta receta. |
| SECTION-HEADER-001-USE-CONFIG-03 | headingLevel=1..6 | Nivel que corresponde al árbol de contenido de la página. | No saltar niveles para simular énfasis. |
| SECTION-HEADER-001-USE-CONFIG-04 | showBreadcrumbs | Existe jerarquía útil y breadcrumbs aporta datos reales. | No reservar una fila vacía solo por la booleana. |
| SECTION-HEADER-001-USE-CONFIG-05 | showDescription | Hay apoyo necesario para comprender alcance o instrucciones de sección. | No esconder una restricción esencial sin alternativa. |
| SECTION-HEADER-001-USE-CONFIG-06 | showMetadata | Hay datos informativos útiles y actuales. | No tratar una fecha de ejemplo como valor vigente. |
| SECTION-HEADER-001-USE-CONFIG-07 | showActions | Controla la fila de Inputs y General actions conjuntamente. | No usarlo como si fuera solo la CTA. |
| SECTION-HEADER-001-USE-CONFIG-08 | Slots 0..n | Agregar, quitar y ordenar controles compatibles por tarea. | No fijar cinco Inputs o dos acciones por la muestra. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| SECTION-HEADER-001-USE-COPY-01 | Lista | Comprobantes | Identifica el tipo de contenido que se consulta. |
| SECTION-HEADER-001-USE-COPY-02 | Filtros | Consulta comprobantes del periodo seleccionado | La descripción explica alcance sin repetir cada Label. |
| SECTION-HEADER-001-USE-COPY-03 | Fecha 01/01 de muestra | Fecha de actualización real o ausencia explícita | Evita presentar datos de maqueta como información vigente. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| SECTION-HEADER-001-USE-STATE-01 | Carga de sección | Título y alcance deben identificarse aun si faltan datos de Body. | No sustituir el nombre de sección por Cargando. |
| SECTION-HEADER-001-USE-STATE-02 | Cambio de filtros | Inputs modifica el contenido del mismo ámbito. | El host conserva valores y actualiza resultados sin cambiar el título a cada opción. |
| SECTION-HEADER-001-USE-STATE-03 | Acción local | General actions solicita una operación sobre la sección. | Definir datos afectados y distinguirla de acciones globales o de fila. |
| SECTION-HEADER-001-USE-STATE-04 | Sin Metadata | No existe dato pertinente que mostrar. | Retirar región sin inventar placeholders de estado. |
| SECTION-HEADER-001-USE-STATE-05 | Título largo | Crece por contenido y la raíz admite wrap. | No truncar el nombre indispensable ni imponer el alto de la muestra. |
| SECTION-HEADER-001-USE-STATE-06 | Error de consulta | Body/feedback local comunica el fallo y la recuperación. | No convertir todo Section Header en un estado error no existente. |

#### Comportamiento que ya ofrece la implementación

La raíz admite wrap según contenido. Título puede crecer y headingLevel refleja jerarquía real. showActions controla la fila que contiene inputs y actions. Metadata no es una región de botones. Las medidas de 1225 px y alturas 218/219 son referencias, no mínimos de todo producto.

#### Teclado, foco y acceso

Un título reconocible, nivel correcto y relaciones con filtros. Fechas y estado deben ser legibles; la excepción heredada de contraste de fecha sigue registrada. Logo en vez de título conserva alt y nombre de sección.

### Patrones de producto

<a id="section-header-001-pattern-01"></a>

#### SECTION-HEADER-001-PATTERN-01 · Listado con filtros y acción principal

**Cuándo usar.** Se consulta un conjunto de comprobantes.

**Antes de interactuar.** Definir título, ruta, descripción y los filtros que de verdad afectan el listado; separar Metadata de Inputs y acciones.

**Interacción.** La persona modifica el periodo o empresa local y el host actualiza el conjunto conservando la relación entre filtros y resultados.

**Resultado.** Una acción principal como Crear comprobante conserva jerarquía y un alcance diferente de Exportar resultados.

**Error y recuperación.** Ante fallo de consulta, mantener filtros y mostrar reintento en Body; no borrar el encabezado para presentar un spinner.

**Teclado y foco.** El orden sigue ruta/título y controles; acciones locales tienen nombres específicos y foco visible.

**Evita.** Repetir cuenta global, llenar Metadata de botones o fijar cinco campos vacíos para imitar la captura.

<a id="section-header-001-pattern-02"></a>

#### SECTION-HEADER-001-PATTERN-02 · Encabezado que debe reordenarse

**Cuándo usar.** El título y controles no caben en una sola línea al ampliar texto.

**Antes de interactuar.** Mantener el nivel de encabezado y revisar anchos mínimos de cada control; los Slots siguen siendo independientes.

**Interacción.** Permitir wrap y reorganizar el grupo preservando orden de lectura y relación con la sección.

**Resultado.** Todos los filtros y acciones siguen alcanzables; el alto crece según contenido.

**Error y recuperación.** Si se oculta la fila mediante showActions, considerar que también desaparecen Inputs y ofrecer el flujo que corresponda.

**Teclado y foco.** No reubicar el DOM de modo que Tab contradiga la lectura; no recortar anillos al envolver controles.

**Evita.** Comprimir tipografía, inventar un breakpoint de 640 px como capacidad automática o fijar 218/219 px de alto.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| SECTION-HEADER-001-USE-LAYOUT-01 | Título y jerarquía | HeadingLevel describe la estructura, no la apariencia. | No duplicar h1 dentro de una sección secundaria. |
| SECTION-HEADER-001-USE-LAYOUT-02 | Filas y wrap | El contenido decide alto; mantener controles relacionados próximos. | No convertir las medidas 1225×218/219 de referencia en mínimos universales. |
| SECTION-HEADER-001-USE-LAYOUT-03 | Filtros y acciones | Conservar separación por propósito sin mezclar información y operación. | No alinear una CTA con ayuda de otro campo por accidente. |
| SECTION-HEADER-001-USE-LAYOUT-04 | Contraste de fecha | La limitación de origen de la fecha permanece registrada. | No declarar conformidad global ni resolverla repintando tokens locales. |
| SECTION-HEADER-001-USE-LAYOUT-05 | Cuatro temas | Las familias hijas heredan el tema del producto. | No elegir un tema distinto para resaltar un filtro. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Título, datos, estado, fechas, filtros, orden, cantidad, efectos y regla de composición en espacios estrechos.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `title` | Requerida en su caso: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `logoInsteadTitle` | Opcional: `boolean` | Sustituye visualmente el título por Beni sin firma; title sigue siendo su nombre accesible. |
| `headingLevel` | Opcional: `1 \| 2 \| 3 \| 4 \| 5 \| 6` | Nivel semántico 1-6 según la página, no según tamaño visual. |
| `description` | Opcional: `string` | Explica alcance o siguiente paso pertinente; no reemplaza la etiqueta del control. |
| `breadcrumbs` | Opcional: `ReactNode` | Ruta jerárquica real, independiente de las acciones y metadatos de la sección. |
| `metadata` | Opcional: `ReactNode` | Slot para estado/fecha y datos de consulta; no acciones interactivas de negocio. |
| `inputs` | Opcional: `ReactNode` | Slot independiente para controles que cambian el contenido de la sección. |
| `actions` | Opcional: `ReactNode` | Slot de acciones locales; conservar jerarquía y efectos claros. |
| `showBreadcrumbs` | Opcional: `boolean` | Visibilidad de la ruta; conservar título local y orientación suficiente. |
| `showDescription` | Opcional: `boolean` | Visibilidad de la descripción de apoyo; no ocultar información esencial para comprender la tarea. |
| `showMetadata` | Opcional: `boolean` | Visibilidad del contexto de estado/fecha; no reservar una región vacía por estética. |
| `showActions` | Opcional: `boolean` | Oculta o muestra la fila de Inputs y General actions. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **38 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `badge/color/bg/success` | Roles de contenido/estado/superficie. |
| `badge/radius/container` | Geometría y separación de receta. |
| `badge/spacing/compact` | Geometría y separación de receta. |
| `badge/spacing/inline` | Geometría y separación de receta. |
| `badge/spacing/none` | Geometría y separación de receta. |
| `breadcrumb/spacing/back-gap` | Geometría y separación de receta. |
| `breadcrumb/spacing/container-none` | Geometría y separación de receta. |
| `button/color/bg/primary-default` | Roles de contenido/estado/superficie. |
| `button/radius/container` | Geometría y separación de receta. |
| `button/size/height-large` | Geometría y separación de receta. |
| `button/spacing/lg` | Geometría y separación de receta. |
| `button/spacing/sm` | Geometría y separación de receta. |
| `icon-button/border/width` | Geometría y separación de receta. |
| `icon-button/color/bg/secondary-default` | Roles de contenido/estado/superficie. |
| `icon-button/color/icon/secondary-default` | Roles de contenido/estado/superficie. |
| `icon-button/color/stroke/secondary-default` | Roles de contenido/estado/superficie. |
| `icon-button/radius/control` | Geometría y separación de receta. |
| `icon-button/size/control-large` | Geometría y separación de receta. |
| `icon-button/spacing/none` | Geometría y separación de receta. |
| `input/spacing/none` | Geometría y separación de receta. |
| `input/spacing/sm` | Geometría y separación de receta. |
| `section-header/color/bg/default` | Roles de contenido/estado/superficie. |
| `section-header/color/text/metadata-default` | Roles de contenido/estado/superficie. |
| `section-header/color/text/primary-default` | Roles de contenido/estado/superficie. |
| `section-header/font/body-size` | Escala y tipografía de receta. |
| `section-header/font/body-style` | Escala y tipografía de receta. |
| `section-header/font/family` | Escala y tipografía de receta. |
| `section-header/font/letter-spacing` | Escala y tipografía de receta. |
| `section-header/font/title-size` | Escala y tipografía de receta. |
| `section-header/font/title-style` | Escala y tipografía de receta. |
| `section-header/radius/container` | Geometría y separación de receta. |
| `section-header/size/content-min-width` | Geometría y separación de receta. |
| `section-header/size/metadata-width` | Geometría y separación de receta. |
| `section-header/size/title-max-width` | Geometría y separación de receta. |
| `section-header/spacing/container-padding` | Geometría y separación de receta. |
| `section-header/spacing/content-wrap-gap` | Geometría y separación de receta. |
| `section-header/spacing/heading-gap` | Geometría y separación de receta. |
| `section-header/spacing/section-gap` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **SECTION-HEADER-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: app-shell, header, breadcrumb, input.

## API tipada de referencia

```tsx
export interface SectionHeaderProps {
  title: string;
  logoInsteadTitle?: boolean;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  description?: string;
  breadcrumbs?: ReactNode;
  metadata?: ReactNode;
  inputs?: ReactNode;
  actions?: ReactNode;
  showBreadcrumbs?: boolean;
  showDescription?: boolean;
  showMetadata?: boolean;
  showActions?: boolean;
  className?: string;
}
```

### Defaults observados en React

```tsx
SectionHeader({ title, headingLevel = 2, logoInsteadTitle = false, description, breadcrumbs, metadata, inputs, actions,
  showBreadcrumbs = true, showDescription = true, showMetadata = true, showActions = true,
  className })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/section-header.contract.v1.0.0.md` · SHA-256 `3f7aa013f0cac29445386ae0fb9e7d524f5a1308df1ff3ece9bb4ebe144616fe`.
- `specs/patterns/forms.app-shell.amendment.v1.0.0.md` · SHA-256 `b6efd55f9a63e5214b1df7c6481c5a4a2a632dabfc3dce6b2509c296118441e0`.
- `specs/patterns/tabs.local-navigation.amendment.v1.0.0.md` · SHA-256 `46195cdb9d425f2cef773a5b0686c1760d8a6511bb36319b085538608242e7e9`.
- `specs/patterns/tables-pagination-selection.amendment.v1.0.0.md` · SHA-256 `e72825cdddb887203fb061fb09c14847a39c08ed2c0ff9f26bcc1b5fe0558326`.
- `implementations/web/src/components/section-header.tsx` · SHA-256 `e99ca8fd5e71874d03cd9dfeb81f3539c667c2bc0f5f1827a18dbc58349b727b`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
