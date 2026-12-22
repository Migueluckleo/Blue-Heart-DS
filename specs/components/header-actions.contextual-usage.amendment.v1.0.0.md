---
contract_schema: "sdd-project/0.2"
contract_id: "HEADER-ACTIONS-001"
amendment_id: "HEADER-ACTIONS-CONTEXTUAL-USAGE-001"
name: "Header actions · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/header-actions.contract.v1.0.0.md"
base_contract_id: "HEADER-ACTIONS-001"
applies_to: ["HEADER-ACTIONS-001"]
related_components: ["HEADER-001", "ICON-BUTTON-001", "DOT-001"]
pattern_ids: ["HEADER-ACTIONS-001-PATTERN-01", "HEADER-ACTIONS-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Header actions · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](header-actions.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md).

## Guía semántica normativa

Reunir el conjunto oficial de acciones globales del producto.

Usar dentro de Header para sincronización, ayuda, aplicaciones y notificaciones. Acciones de registro viven en la tabla; las de sección, en Section Header.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| HEADER-ACTIONS-001-USE-INTENT-01 | Operaciones globales del producto | Header Actions | Reúne un conjunto fijo de accesos de plataforma. |
| HEADER-ACTIONS-001-USE-INTENT-02 | Crear o exportar en una sección | General actions de Section Header | La operación afecta al contenido local, no a la sesión completa. |
| HEADER-ACTIONS-001-USE-INTENT-03 | Editar una fila | Acción de registro en tabla | La fila identifica el alcance que un icono global no expresa. |
| HEADER-ACTIONS-001-USE-INTENT-04 | Actuar sobre selección múltiple | Floating Actions | La selección temporal de IDs requiere un grupo contextual propio. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| HEADER-ACTIONS-001-USE-PART-01 | Conjunto actions | El número elige una composición aprobada de uno a cinco accesos. | No interpretarlo como una lista arbitraria. |
| HEADER-ACTIONS-001-USE-PART-02 | Icon Buttons | Ghost Large con iconos reconocibles y nombre por acción. | No ocultar labels de Button para fabricarlos. |
| HEADER-ACTIONS-001-USE-PART-03 | Notificaciones | Dot y conteo pertenecen al alcance de notificaciones globales. | No reutilizarlo para filas seleccionadas. |
| HEADER-ACTIONS-001-USE-PART-04 | Callback onAction | Entrega sync, academy, support, apps o notifications al host. | No confundir el evento con una operación ya completada. |

### Variantes, tamaños, superficie e iconos

Cinco composiciones actions 1/2/3/4/5 con listas fijas. 5: Sincronizar, Academia, Soporte, Aplicaciones, Notificaciones; 4 elimina Academia; 3 conserva Sincronizar, Aplicaciones y Notificaciones; 2 Aplicaciones/Notificaciones; 1 Notificaciones. No equivale a tomar los primeros N.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| HEADER-ACTIONS-001-USE-CONFIG-01 | actions=5 | Sincronizar, Academia, Soporte, Aplicaciones y Notificaciones. | No añadir una sexta acción local dentro de esta receta. |
| HEADER-ACTIONS-001-USE-CONFIG-02 | actions=4 | Sincronizar, Soporte, Aplicaciones y Notificaciones; se retira Academia. | No tomar los primeros cuatro de la variante cinco. |
| HEADER-ACTIONS-001-USE-CONFIG-03 | actions=3 | Sincronizar, Aplicaciones y Notificaciones. | No conservar Academia y retirar Soporte por simple recorte visual. |
| HEADER-ACTIONS-001-USE-CONFIG-04 | actions=2 | Aplicaciones y Notificaciones. | No elegir dos iconos libres ajenos a la lista. |
| HEADER-ACTIONS-001-USE-CONFIG-05 | actions=1 | Solo Notificaciones. | No reinterpretarlo como botón global personalizable. |
| HEADER-ACTIONS-001-USE-CONFIG-06 | notifications=0 | No se muestra Dot de conteo. | No indicar novedad solo por abrir una pantalla. |
| HEADER-ACTIONS-001-USE-CONFIG-07 | notifications>99 | Se representa 99+ en esta composición. | No trasladar ese límite a todos los contadores del sistema. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| HEADER-ACTIONS-001-USE-COPY-01 | Ayuda | Abrir soporte | El nombre accesible expresa el destino de la acción. |
| HEADER-ACTIONS-001-USE-COPY-02 | Sincronizado al clic | Sincronización iniciada | El resultado depende del servicio, no del evento. |
| HEADER-ACTIONS-001-USE-COPY-03 | 1 de muestra | Cantidad global real | Evita inventar una novedad por el default del ejemplo. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| HEADER-ACTIONS-001-USE-STATE-01 | Default | Cada acción disponible conserva su rol y nombre. | No usar selected para marcar la sección local. |
| HEADER-ACTIONS-001-USE-STATE-02 | Hover / pressed | Exploración y pulsación momentáneas del Icon Button. | No anunciar sincronización exitosa al presionar. |
| HEADER-ACTIONS-001-USE-STATE-03 | Focus | Señal de navegación con Tab/Shift+Tab según la familia hija. | Mantener anillo y nombre; el conteo no es otro foco. |
| HEADER-ACTIONS-001-USE-STATE-04 | Cambio de cantidad | El host actualiza el dato real de notificaciones. | No limpiar el número automáticamente por abrir el panel. |
| HEADER-ACTIONS-001-USE-STATE-05 | Acción iniciada | onAction entrega una identidad, no un resultado. | El host muestra carga/resultado desde el patrón adecuado; Icon Button no añade Loading. |
| HEADER-ACTIONS-001-USE-STATE-06 | Destino cerrado | El panel o flujo externo termina. | Restaurar foco al icono que lo abrió o al contexto lógico que permanece. |

#### Comportamiento que ya ofrece la implementación

Usa Icon Button Ghost Large según su receta. onAction emite sync/academy/support/apps/notifications; el host resuelve el efecto. notifications numérico se normaliza a entero no negativo; con cero no hay Dot. Más de 99 se representa como 99+ en esta composición.

#### Teclado, foco y acceso

Nombre accesible por acción, conteo del mismo ámbito y foco de teclado. No anunciar novedad como error ni borrar el conteo automáticamente por abrir la vista. El Dot no crea otro control.

### Patrones de producto

<a id="header-actions-001-pattern-01"></a>

#### HEADER-ACTIONS-001-PATTERN-01 · Abrir notificaciones globales

**Cuándo usar.** La plataforma conserva eventos no leídos de la cuenta/empresa vigente.

**Antes de interactuar.** Definir el alcance, obtener un conteo real y conectar notifications al panel real del host.

**Interacción.** El icono abre el panel mediante onAction; el Dot no crea un control independiente y la apertura no prueba lectura.

**Resultado.** Actualizar el conteo solo con la política de leído del producto; mantener accesibles los eventos importantes.

**Error y recuperación.** Si falla la consulta del panel, mostrar error y reintento allí sin anunciar que ya no hay notificaciones.

**Teclado y foco.** Abrir y cerrar conserva recorrido de teclado y retorno al disparador.

**Evita.** Copiar 1 como dato permanente, borrar todo al abrir o dar foco al Dot.

<a id="header-actions-001-pattern-02"></a>

#### HEADER-ACTIONS-001-PATTERN-02 · Solicitar sincronización

**Cuándo usar.** La acción global debe actualizar datos de plataforma.

**Antes de interactuar.** Usar un conjunto que contenga sync y definir qué datos afecta, requisitos y región de respuesta.

**Interacción.** onAction=sync inicia la lógica del host; evitar una activación duplicada mediante el flujo real sin inventar Loading en Icon Button.

**Resultado.** Comunicar sincronización terminada en la región de feedback apropiada; la pulsación por sí sola no es éxito.

**Error y recuperación.** Explicar un fallo con recuperación válida y conservar los datos previos útiles.

**Teclado y foco.** El foco no salta a un spinner; si se abre un diálogo, el host gobierna entrada y retorno.

**Evita.** Usar el mismo icono para exportar una tabla o colorearlo como selected para indicar un proceso pendiente.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| HEADER-ACTIONS-001-USE-LAYOUT-01 | Escala uniforme | Todos los accesos conservan Ghost Large de su receta. | No mezclar tamaños para destacar una acción global. |
| HEADER-ACTIONS-001-USE-LAYOUT-02 | Poco ancho | Revisar composición y alcance del conjunto completo. | No ocultar iconos aleatoriamente como supuesto overflow nativo. |
| HEADER-ACTIONS-001-USE-LAYOUT-03 | Conteo y separación | Conservar espacio para 99+ y anillos de foco sin recortes. | No solapar el número con el icono vecino. |
| HEADER-ACTIONS-001-USE-LAYOUT-04 | Temas | Los hijos oficiales resuelven roles de producto; el conteo conserva su significado. | No pintar cada icono por una prioridad inventada. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Disponibilidad y conjunto aprobado, destinos, datos no leídos y política de lectura; un click no demuestra sincronización terminada.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `actions` | Opcional: `1 \| 2 \| 3 \| 4 \| 5` | Cantidad que selecciona una composición fija; 5 por defecto, no lista arbitraria. |
| `notifications` | Opcional: `number` | Conteo real de notificaciones; cero oculta Dot y >99 usa 99+ en esta receta. |
| `onAction` | Opcional: `(action: HeaderAction) => void` | Recibe la identidad simbólica sync/academy/support/apps/notifications; el host conecta el destino. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **4 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `icon-button/color/icon/ghost-default` | Roles de contenido/estado/superficie. |
| `icon-button/radius/control` | Geometría y separación de receta. |
| `icon-button/size/control-large` | Geometría y separación de receta. |
| `icon-button/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **HEADER-ACTIONS-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: header, icon-button, dot.

## API tipada de referencia

```tsx
export interface HeaderActionsProps {
  actions?: 1 | 2 | 3 | 4 | 5;
  notifications?: number;
  onAction?: (action: HeaderAction) => void;
}
```

```tsx
export type HeaderAction = 'sync' | 'academy' | 'support' | 'apps' | 'notifications';
```

### Defaults observados en React

```tsx
HeaderActions({ actions=5,notifications=1,onAction })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Huellas actualizadas el 22 de diciembre de 2026 a los bytes vigentes; las reglas de esta guía no cambian. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/header-actions.contract.v1.0.0.md` · SHA-256 `78401d643bb90f88b3ed67fd73a0c9be2bf8d132da626bc7c773dd886c015ec5`.
- `specs/patterns/dot-icon-button.signals-actions.amendment.v1.0.0.md` · SHA-256 `467f7395b693f09b9afc4d4f26acb7f0a086de04b5496bc7647be75c7d4e39e6`.
- `implementations/web/src/components/header-actions.tsx` · SHA-256 `1de4e32c516df822a788196150cfdfa16879aa518a0f5de664d2dc48d0317d1c`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
