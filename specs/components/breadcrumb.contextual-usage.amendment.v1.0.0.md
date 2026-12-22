---
contract_schema: "sdd-project/0.2"
contract_id: "BREADCRUMB-001"
amendment_id: "BREADCRUMB-CONTEXTUAL-USAGE-001"
name: "Breadcrumb · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/breadcrumb.contract.v1.0.0.md"
base_contract_id: "BREADCRUMB-001"
applies_to: ["BREADCRUMB-001"]
related_components: ["BREADCRUMB-ITEM-001", "SECTION-HEADER-001", "STEPPER-001"]
pattern_ids: ["BREADCRUMB-001-PATTERN-01", "BREADCRUMB-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Breadcrumb · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](breadcrumb.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md).

## Guía semántica normativa

Expresar la ubicación actual en una jerarquía y ofrecer regreso a ancestros.

Usar en navegación jerárquica de contenido. No representa historial del navegador, etapas completadas ni pestañas. Back lleva al padre inmediato de la jerarquía.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| BREADCRUMB-001-USE-INTENT-01 | Orientar una jerarquía de contenido | Breadcrumb | Identifica ancestros y ubicación actual, con acceso a niveles superiores. |
| BREADCRUMB-001-USE-INTENT-02 | Regresar al padre inmediato | Back del Breadcrumb o compact | El padre es una relación estable del contenido. |
| BREADCRUMB-001-USE-INTENT-03 | Volver a lo visitado antes | Historial del navegador / navegación del host | No es necesariamente el padre del objeto actual. |
| BREADCRUMB-001-USE-INTENT-04 | Mostrar pasos o paneles | Stepper / Tabs | Ni etapas ni filtros representan ancestros de una página. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| BREADCRUMB-001-USE-PART-01 | Inicio / primer nivel | Destino superior real de la jerarquía. | No agregar Inicio si no existe un destino definido. |
| BREADCRUMB-001-USE-PART-02 | Ancestros | Enlaces ordenados del nivel superior hacia el padre. | No reordenar por frecuencia de uso. |
| BREADCRUMB-001-USE-PART-03 | Actual | Texto final que identifica el contenido presente. | No hacerlo enlace a sí mismo ni una acción de edición. |
| BREADCRUMB-001-USE-PART-04 | Separadores | CaretRight decorativo entre niveles. | No añadirles foco ni nombre repetitivo. |
| BREADCRUMB-001-USE-PART-05 | Overflow | Control para recuperar ancestros omitidos. | No ocultar niveles sin una vía de acceso. |
| BREADCRUMB-001-USE-PART-06 | Back | Retorno al último ancestro, no a window.history.back. | No perder relación jerárquica al llegar desde un enlace externo. |

### Variantes, tamaños, superficie e iconos

Cinco presentaciones fuente: levels 2/3/4/5/collapsed. React recibe ancestros reales y current. En rutas largas conserva primer nivel, último ancestro y actual; overflow revela los omitidos. compact muestra el padre como enlace de retorno.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| BREADCRUMB-001-USE-CONFIG-01 | levels 2 / 3 / 4 / 5 | Representar la cantidad real de niveles que ofrece la fuente. | No inventar niveles para alcanzar una cantidad de muestra. |
| BREADCRUMB-001-USE-CONFIG-02 | collapsed automático | En web, ancestors.length>=5 activa la reducción por defecto. | No aplicar el umbral al número total sin distinguir ancestros y actual. |
| BREADCRUMB-001-USE-CONFIG-03 | collapsed explícito | El host decide reducir una ruta larga conservando acceso a omitidos. | No retirar actual ni el padre más próximo. |
| BREADCRUMB-001-USE-CONFIG-04 | compact=true | Mostrar solo el padre como retorno cuando el contexto lo requiere. | No presentarlo como historial de sesiones. |
| BREADCRUMB-001-USE-CONFIG-05 | showBack=true | Retorno explícito al padre jerárquico. | No usarlo para cancelar un formulario sin definir pérdida de trabajo. |
| BREADCRUMB-001-USE-CONFIG-06 | Ruta reducida | Conservar primer nivel, último ancestro y actual; overflow recupera los intermedios. | No convertir puntos suspensivos en texto sin control. |
| BREADCRUMB-001-USE-CONFIG-07 | Actual extenso | Nombre completo de la página o registro. | No almacenar como título la versión truncada por el layout. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| BREADCRUMB-001-USE-COPY-01 | Atrás | Volver a Pólizas | Aclara el padre real cuando el contexto lo necesita. |
| BREADCRUMB-001-USE-COPY-02 | Detalle | Póliza P-0458 | Identifica el objeto presente sin confundirlo con una etapa. |
| BREADCRUMB-001-USE-COPY-03 | ... sin nombre | Mostrar niveles anteriores | El control de overflow expresa qué revela. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| BREADCRUMB-001-USE-STATE-01 | Ruta normal | Todos los ancestros relevantes son visibles y el actual es texto. | Conservar una sola marca aria-current=page. |
| BREADCRUMB-001-USE-STATE-02 | Overflow cerrado | Los niveles omitidos no compiten con la lectura principal. | El botón tiene nombre explícito y expanded coherente. |
| BREADCRUMB-001-USE-STATE-03 | Overflow abierto | El host/componente revela los enlaces omitidos según implementación. | Acceso por teclado y nombres de destinos reales. |
| BREADCRUMB-001-USE-STATE-04 | Escape | Cierra el overflow y devuelve el foco a su disparador. | No navegar hacia atrás ni borrar la ruta. |
| BREADCRUMB-001-USE-STATE-05 | Navegar a ancestro | El host cambia de contenido y actualiza la jerarquía. | El objeto actual deja de ser current tras la navegación. |
| BREADCRUMB-001-USE-STATE-06 | Entrada externa | La página se abre sin historial previo de navegación dentro del producto. | Back conserva el padre definido, no un destino desconocido del navegador. |

#### Comportamiento que ya ofrece la implementación

Por defecto collapsed cuando ancestors.length>=5; el host puede indicarlo. El padre es el último ancestro, nunca un window.history.back implícito. Escape cierra el overflow y devuelve foco a su botón. Current es texto sin navegación.

#### Teclado, foco y acceso

Región de navegación con nombre y lista ordenada. Un único aria-current=page al final. Enlaces reales, separadores decorativos y nombre explícito para revelar niveles anteriores.

### Patrones de producto

<a id="breadcrumb-001-pattern-01"></a>

#### BREADCRUMB-001-PATTERN-01 · Detalle de una póliza

**Cuándo usar.** Jerarquía Contabilidad, Pólizas y una póliza concreta.

**Antes de interactuar.** Aportar ancestros con label/href reales y current con el identificador comprensible del objeto.

**Interacción.** La persona puede abrir Pólizas o el nivel superior; el actual no tiene una acción implícita.

**Resultado.** El nuevo contenido actualiza ruta y título local, conservando identidad de producto en Header.

**Error y recuperación.** Si hay cambios pendientes en el detalle, el host aplica el flujo de salida antes de perderlos.

**Teclado y foco.** Los separadores no reciben Tab; al navegar, el foco se orienta al nuevo contexto.

**Evita.** Construir la ruta con páginas visitadas recientemente o hacer editable la póliza al pulsar el texto actual.

<a id="breadcrumb-001-pattern-02"></a>

#### BREADCRUMB-001-PATTERN-02 · Ruta larga y retorno compacto

**Cuándo usar.** El contenido tiene varios niveles y el panel es estrecho.

**Antes de interactuar.** Elegir reducción con un umbral coherente o compact según el contexto; nunca descartar ancestros sin acceso.

**Interacción.** El overflow revela los niveles omitidos; compact enlaza al padre inmediato definido en ancestors.

**Resultado.** Se conserva lectura de ubicación y posibilidad de retornar aunque la persona llegó desde otra aplicación.

**Error y recuperación.** Una URL de ancestro no disponible se gestiona como fallo de navegación, no se reemplaza por history.back.

**Teclado y foco.** Escape cierra el overflow y restaura el foco al botón; activar un enlace navega de verdad.

**Evita.** Llamar Atrás al historial del navegador o interpretar compact como un paso anterior de Stepper.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| BREADCRUMB-001-USE-LAYOUT-01 | Ancho | Elegir una presentación admitida que conserve ubicación y acceso a ancestros. | No reducir fuente hasta hacer ilegible la jerarquía. |
| BREADCRUMB-001-USE-LAYOUT-02 | Título y ruta | Complementan niveles distintos: el título orienta la tarea y la ruta sus padres. | No sustituir todo Section Header por una lista de enlaces. |
| BREADCRUMB-001-USE-LAYOUT-03 | Actual largo | Preservar nombre completo accesible y una solución de layout del host. | No convertir truncado visual en dato fuente. |
| BREADCRUMB-001-USE-LAYOUT-04 | Temas | Usar roles oficiales de enlaces, actual y separadores. | No colorear todos los niveles como actuales. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Jerarquía, URLs, padre, título actual y ancho disponible. No derivar rutas desde Label o ejemplos Figma.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `href` | Requerida en su caso: `string` | Destino real del enlace; no inferir la URL a partir de Label. |
| `type` | Opcional: `'text' \| 'icon'` | Variante oficial por intención y configuración descritas arriba; no inventar combinaciones por similitud. |
| `ancestors` | Requerida en su caso: `readonly [BreadcrumbAncestor, ...BreadcrumbAncestor[]]` | Lista no vacía con label y href reales, desde nivel más alto hasta el padre. |
| `current` | Requerida en su caso: `string` | Nombre de la página actual; queda al final como texto, no enlace. |
| `showBack` | Opcional: `boolean` | Visibilidad del acceso al padre, no una llamada al historial del navegador. |
| `collapsed` | Opcional: `boolean` | Colapsa niveles intermedios cuando corresponde; default desde cinco ancestros. |
| `compact` | Opcional: `boolean` | Solo enlace al padre inmediato, con icono Back según showBack. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **7 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `breadcrumb/color/icon/back-default` | Roles de contenido/estado/superficie. |
| `breadcrumb/size/back` | Geometría y separación de receta. |
| `breadcrumb/spacing/back-gap` | Geometría y separación de receta. |
| `breadcrumb/spacing/container-gap` | Geometría y separación de receta. |
| `breadcrumb/spacing/container-none` | Geometría y separación de receta. |
| `breadcrumb/spacing/item-gap` | Geometría y separación de receta. |
| `breadcrumb/spacing/item-none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **BREADCRUMB-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: breadcrumb-item, section-header, stepper.

## API tipada de referencia

```tsx
export interface BreadcrumbAncestor {
  label: string;
  href: string;
  type?: 'text' | 'icon';
}
```

```tsx
export interface BreadcrumbProps {
  label?: string;
  ancestors: readonly [BreadcrumbAncestor, ...BreadcrumbAncestor[]];
  current: string;
  showBack?: boolean;
  collapsed?: boolean;
  compact?: boolean;
}
```

### Defaults observados en React

```tsx
Breadcrumb({ label = 'Ruta de navegación', ancestors, current, showBack = true,
  collapsed = ancestors.length >= 5, compact = false })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/breadcrumb.contract.v1.0.0.md` · SHA-256 `9ebe8c835f06524e6d08da68d49515e613e06c6ec74b41037778118a5eb1ef50`.
- `implementations/web/src/components/breadcrumb.tsx` · SHA-256 `e4505b9586ed0f0dedd96ac6044c8ba4364c7435995ba27268155252e3aa6eaf`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
