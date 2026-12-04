# Solicitud a Codex · Normalización de cabeceras de enmiendas BlueHeart DS

Repositorio: `blueheart-rebuild`. Lee `AGENTS.md` y aplica P03, P05, P06 y P08. Antecedente: `06-SOPORTE/remediacion-contratos-web-2026-12-04/normalizacion-enmiendas.md`.

## Objetivo

Unificar el frontmatter de todas las enmiendas de `specs/` con una sola convención, sin cambiar qué gobierna cada documento y sin romper a ningún consumidor. El resultado debe ser funcionalmente idéntico: mismas familias cubiertas, mismas dependencias, mismos datos y las mismas respuestas de consulta.

Esta tarea cambia metadatos. No modifica reglas de diseño, datos JSON delegados, tokens, variantes, APIs ni implementaciones Figma o web.

## Estado de partida (corte del 4 dic 2026, 16:39)

- 53 documentos de enmienda: 41 en `specs/components` y `specs/foundations`, 12 en `specs/patterns`. El análisis previo contó 48; desde entonces se añadieron 5.
- 38 con `type` distinto de `amendment` (`component-amendment`, `tokens`, `component`, `foundation-amendment`).
- 32 con doble identidad (`contract_id` de la base + `amendment_id` propio). Las demás usan un `contract_id` propio.
- 11 conjuntas, que aplican a varios contratos.
- 1 cadena a otra enmienda: `inline-notification.layout-isotipo` → `INLINE-NOTIFICATION-001-CTA`.
- 2 sin base primaria clara: `header-app-shell.spacing` (HEADER-001 y APP-SHELL-001) y `caution` (Variables, Body, Badge y Linear Progress).
- Campos de relación solapados: `applies_to`, `amends`, `base_contract` (ruta) y `base_contract_id`.
- 2 sustituciones sin marcar: `buttons.contextual-usage v1.0.2`, sustituida por v1.0.3, y `buttons.actions v1.0.0` (patrón), sustituido por v1.0.1. Las dos siguen APPROVED sin `superseded_by`.

Matriz de referencia por archivo: pestaña "Matriz de migración" del inventario. Úsala como orientación; tu propia matriz, generada desde el repositorio, es la autoridad.

## Decisiones ya tomadas (aplicar)

- **D1 · Convención:**
  - `type: amendment` en todas.
  - `amendment_id` único por documento, igual al ID propio actual.
  - `base_contract_id`: el contrato dueño primario.
  - `applies_to`: lista completa de contratos afectados, incluido el primario.
- **D2 · Base primaria de las conjuntas:**
  - La familia que da nombre al archivo. Así, `header-app-shell.spacing` → `HEADER-001`.
  - En las enmiendas de foundations, el foundation de mayor nivel: `caution` → `FOUNDATIONS-BLUEHEART-VARIABLES-001`.
  - En los patrones de `specs/patterns`, el componente que encabeza el nombre del archivo.
- **D3 · Cadenas:** la enmienda que extiende otra enmienda declara `base_contract_id` del contrato base (`INLINE-NOTIFICATION-001`) y un campo nuevo `extends_amendment: INLINE-NOTIFICATION-001-CTA`. La cadena autónoma de Characters (`characters.identity-chain`) sigue la misma regla.
- **D4 · Compatibilidad:**
  - `contract_id`, `amends` y `base_contract` se conservan como alias de solo lectura durante esta migración. Los lectores los aceptan, pero el ID efectivo sale de `amendment_id`.
  - Retirarlos es otra tarea, que solicitaré aparte.
- **D5 · Estados:** las sustituciones sin marcar se corrigen primero, en un lote propio.

Si encuentras un caso que estas reglas no resuelven sin ambigüedad, regístralo como CONFLICT en la matriz y detén solo ese archivo. No elijas por intuición.

## Fases

### Fase 0 · Preparación

1. El árbol de trabajo tiene muchos cambios sin commit (`catalog/`, `graphify-out/`, `implementations/web/`, entre otros). No los mezcles con esta tarea. Informa el estado y pide instrucción antes de crear la rama si no puedes aislarlos.
2. Trabaja en una rama o worktree nuevo.
3. Captura una **línea base** con el corpus actual, sin cambios, y guarda las salidas en `output/amendment-migration/baseline/`:
   - `contract_records` y `generate_status` de `scripts/ds_core.py`.
   - Resolución de dependencias (`scripts/ds_dependencies.py`) e índice de consumo (`scripts/ds_consumption.py`).
   - Manifiesto e índice de skills (`scripts/ds_skills.py`) y `implementations/web/components.registry.json` generado (`implementations/web/scripts/generate.py`).
   - Respuestas de `scripts/consumer_graph.py` para un conjunto fijo de consultas: una por familia con enmiendas, más Characters, Inline Notification, Header y Caution.
   - Grafo de la skill PO (`scripts/refresh-source.py`) y de Figma portable (`scripts/graph.py`), con sus fixtures y pruebas actuales.
   - SHA-256 de todos los JSON en `specs/data`, `specs/tokens` y `specs/policies`.

### Fase 1 · Sustituciones sin marcar (lote pequeño)

Marca `buttons.contextual-usage.amendment.v1.0.2` y `buttons.actions.amendment.v1.0.0` como `SUPERSEDED`, con `superseded_by` apuntando a su sucesora. Conserva los archivos como historial y comprueba que ya no entran en las raíces activas. Actualiza `registry/contracts.md`. Cierra este lote por separado con `scripts/ds close --run <ID>`.

### Fase 2 · Lector compatible

1. Crea una sola función de normalización compartida, que devuelva para cada documento:
   - `document_id`
   - `base_contract_id`
   - `applies_to` (lista)
   - `extends_amendment`
   - `aliases`
   - `status`
2. La función debe leer el formato nuevo y el viejo. Debe rechazar con error explícito:
   - Identidades ambiguas.
   - Discrepancias entre el campo nuevo y su alias.
   - IDs que colisionen con un ID base.
3. Haz que la usen todos los lectores: `ds_core.py` (`contract_records`, `generate_status`), `ds_dependencies.py`, `ds_consumption.py`, `ds_skills.py`, `implementations/web/scripts/generate.py`, `consumer_graph.py`, `github_workflow.py`, `refresh-source.py` de la skill PO y `graph.py` de Figma portable.
4. Conserva en `refresh-source.py` la reducción actual de dependencias cruzadas de las enmiendas conjuntas, expresada sobre los campos normalizados y no sobre `type`.
5. Agrega pruebas unitarias del normalizador, con un caso por cada forma actual, y actualiza los fixtures de los paquetes.
6. **Puerta:** con el corpus sin migrar, todas las salidas de la Fase 0 deben ser idénticas byte a byte, o con diferencias explicadas que no cambien el contenido.

### Fase 3 · Matriz previa

Exporta `output/amendment-migration/matrix.csv` con una fila por enmienda:

- archivo y estado
- `type`
- IDs actuales y propuestos
- base primaria y `applies_to` propuestos
- `extends_amendment`
- enmiendas dependientes
- hashes de datos vinculados
- documentación web asociada
- casos especiales y CONFLICT

### Fase 4 · Piloto

Migra solo estos casos y compara contra la línea base:

- Uno por cada `type` actual.
- Una enmienda con doble identidad.
- `characters.identity-chain` (cadena autónoma).
- `inline-notification.layout-isotipo` (cadena a otra enmienda).
- Una conjunta de componentes (`header-app-shell.spacing`) y un patrón conjunto (`tables-pagination-selection`).
- `caution` (foundation conjunta).
- La histórica `buttons.usage.amendment.v1.0.1` (SUPERSEDED).

**Puerta:** cero diferencias funcionales en cobertura por familia, rutas activas, dependencias, GUIDs y lazos Figma, hashes de JSON, guías y respuestas de consulta.

### Fase 5 · Migración completa en copia aislada

Migra las 53 enmiendas en el worktree y repite la comparación completa.

**Puerta:** el único diff permitido es el frontmatter de las enmiendas, más los registros y comprobantes de esta tarea.

### Fase 6 · Aplicación y cierre

1. Integra en la rama de trabajo y actualiza `registry/contracts.md` y la documentación de la convención (`templates/` y la referencia pertinente).
2. Cierra con `scripts/ds close --run <ID>`, incluida la extracción semántica del delta según la skill Graphify.
3. Regenera ambas skills del mismo corte según P08 y verifica sus paquetes.
4. **No publiques ni instales nada:** ni push, ni release, ni instalación local de skills. Deja preparado y reportado lo que requeriría publicación.

### Opcional · Referencias en data_refs

En el mismo cierre, agrega `specs/tokens/component-layer.correction.json` a `data_refs` de los cinco contratos que ya lo citan: App Shell, Conversation Composer, Conversation Response, Stepper y Variables BlueHeart. Conserva sus JSON base y hashes.

## Restricciones

- No edites snapshots, paquetes ni entregas de `05-HISTORICO/` ni `archive/`.
- No alteres `sources/`, ni los JSON de `specs/data`, `specs/tokens` o `specs/policies`. Sus SHA-256 deben quedar iguales.
- No cambies cuerpos de contratos salvo enlaces que dependan de un campo renombrado, y regístralos.
- No cambies estados APPROVED o DELEGATED_FOR_BUILD, salvo la Fase 1.
- No borres el lock de Graphify ni lances otra reconstrucción si encuentras BUSY o WAITING_FOR_SEMANTICS; reutiliza al propietario.
- Si una puerta falla, detente, conserva la evidencia y reporta. No ajustes la comparación para que pase.

## Criterios de aceptación

1. Las 53 enmiendas cumplen D1–D4, o están marcadas CONFLICT con causa.
2. El normalizador tiene pruebas y lo usan todos los lectores listados.
3. La comparación línea base vs. final no tiene diferencias funcionales.
4. Hashes de datos delegados idénticos; 0 enlaces rotos.
5. `scripts/ds close` CURRENT, con grafo, catálogo y ambas skills del mismo corte.
6. Registro y comprobantes actualizados según P05.

## Entregables

Guárdalos en `output/amendment-migration/`:

- `matrix.csv` (antes y después).
- Línea base y salidas finales.
- Diff funcional.
- Resultados de pruebas.
- Lista de CONFLICT.
- Informe breve:
  - qué se cambió y qué no;
  - qué comprobaciones pasaron;
  - qué requiere publicación;
  - qué queda para la tarea de retiro de alias.
