# QA · Grafos de Graphify después de los cambios del 22 de diciembre

Fecha: 2026-12-22. Tarea programada de Miguel: verificar la integridad de los grafos y documentarla. Aplica [P05](../../protocols/05-SELF-DOCUMENTATION-AND-TRACEABILITY.md) GRAPH-SYNC-01 a 04 y el [cierre eficiente](../../references/EFFICIENT-CLOSURE.md).

**ID del cierre:** `graph-closure-2026-12-22-verificado`. El estado vigente (CURRENT, STALE o BLOCKED) lo acredita su comprobante, `output/closures/graph-closure-2026-12-22-verificado.json`, no este documento. Las consultas posteriores al cierre quedan en `output/qa/graph-closure-2026-12-22/`.

## Diagnóstico previo, sin escritura

Corte vigente al empezar: `contextual-guides-skills-120-2026-12-17`.

| Control | Resultado | Evidencia |
|---|---|---|
| Vigencia del grafo | STALE | 1738 fuentes frente a 1717 indexadas: 21 nuevas, 41 cambiadas y 0 eliminadas |
| Integridad del corte anterior | PASS | Los ocho outputs coinciden con los hashes de su cierre; 8745 nodos y 18639 relaciones, sin IDs duplicados, extremos rotos ni autorreferencias |
| Dependencias declaradas | FAIL | 222 de 240 verificadas; faltan 18 de App Shell, Section Header y Buttons, cuyo destino o línea de declaración cambió hoy |
| Versiones sustituidas | FAIL | El índice anterior presenta como vigentes Section Header v1.0.0, DESKTOP-CONTROL-SIZING-001 y las seis guías anteriores |
| Catálogo e índice de consumo | STALE | `catalog/` corresponde al corte del 17 de diciembre |
| Documentación | PASS | `scripts/ds check --docs-only` |
| Derivados web | PASS | `generate.py --check`: 56 familias, 0 desactualizados |
| Lock de escritura | LIBRE | `.ds-writer.lock` conserva el texto de su último propietario, cuyo comprobante está en COMPLETE_LOCAL. El bloqueo se pudo adquirir; no se borró el archivo |

## Semántica del delta

Los lotes `section-header-control-sizing-2026-12-22` y `graph-closure-2026-12-22` se prepararon antes de completar este informe. Quedaron en NEEDS_SEMANTICS, no publicaron nada y los sustituye el cierre indicado arriba. El lote `graph-closure-2026-12-22-final` sí cerró en COMPLETE_LOCAL. Su lectura posterior reveló GRAPH-FIND-05 y 06, y una ruta del entorno temporal en `.graphify_health.json`; este cierre incorpora los hallazgos y corrige la ruta.

Los documentos nuevos y las secciones cambiadas se leyeron para esta extracción. La semántica anterior solo se conserva donde la línea de evidencia es idéntica en la fuente actual. Las versiones SUPERSEDED mantienen su contenido histórico, con su estado y su sustituta registrados en cada nodo.

## Inconsistencias en las fuentes, registradas sin corregir

| ID | Hallazgo | Efecto |
|---|---|---|
| GRAPH-FIND-01 | `workflows/skills/contpaqi-figma-screens/WORKFLOW.md` (línea 149) y `workflows/skills/contpaqi-po-prototypes/WORKFLOW.md` (línea 125) piden leer BUTTON-001 «con su guía contextual v1.0.3», que está SUPERSEDED por la v1.0.4 | Las instrucciones de consumo de ambas skills nombran una versión sustituida |
| GRAPH-FIND-02 | Seis guías vigentes citan en su procedencia hashes de fuentes que cambiaron hoy: app-shell, chat-rail-item, header-actions, loader, stepper y text-area, todas v1.0.0 | Son nueve huellas del corte del 17 de diciembre. No afectan a las reglas ni a los controles del cierre |
| GRAPH-FIND-03 | `registry/contracts.md` conserva como APPROVED, sin marcar su sustitución, las guías Input v1.0.1, Dropdown menu v1.0.1 y Dropdown item v1.0.1 (línea 137), Icon Button v1.0.0 (línea 255) y Buttons v1.0.3 (línea 259). La línea 300 sí las declara SUPERSEDED | El registro se contradice; gobierna el estado del frontmatter de cada guía |
| GRAPH-FIND-04 | Previas a hoy: `chat.contract.v1.0.0.md` (línea 54) enlaza user-message v1.0.0 y `forms.app-shell.amendment.v1.0.0.md` (línea 26) enlaza buttons.actions v1.0.0, ambas SUPERSEDED | Una consulta de dependencias de esas familias devuelve también el documento sustituido, con su estado SUPERSEDED |
| GRAPH-FIND-05 | `section-header/spacing/container-padding` y `section-header/radius/container` están definidos a la vez en `specs/tokens/blueheart-variables.v0.1.2.json` (24 y 16) y en `specs/tokens/section-header.v2.0.0.json` (32 y 0) | Efecto nuevo de la v2.0.0: el lector de consumo responde CONFLICT al pedir uno de esos dos tokens por nombre. La consulta completa de tokens de la familia sí responde, con ambas definiciones |
| GRAPH-FIND-06 | Cinco documentos sustituidos antes de hoy conservan nodos sin la marca SUPERSEDED en el grafo local: buttons.usage v1.0.1, buttons.contextual-usage v1.0.2, buttons.actions v1.0.0 y user-message v1.0.0 y v1.0.1 | Sus fuentes no cambiaron y el protocolo no admite reextraerlas fuera del delta. El índice de consumo sí los declara SUPERSEDED y ninguna familia los usa como fuente vigente |

El encargo inicial no autorizaba editar estas fuentes.

## Correcciones autorizadas después · 2026-12-22

Miguel autorizó corregir las fuentes y eligió crear una versión nueva del inventario de variables.

| ID | Resultado |
|---|---|
| GRAPH-FIND-01 | Corregido: ambos `WORKFLOW.md` nombran la guía v1.0.4 |
| GRAPH-FIND-03 | Corregido: el registro marca las cinco guías como SUPERSEDED y enlaza su sustituta |
| GRAPH-FIND-05 | Corregido en las fuentes: [variables v0.1.3](../implementations/blueheart-variables.v0.1.3.review.md) define los dos tokens una sola vez |
| GRAPH-FIND-02, 04 y 06 | Siguen abiertos. La procedencia de otras guías también cita versiones anteriores de los contratos cuyo enlace pasó a v0.1.3 |

El cierre de estas correcciones es `variables-v013-2026-12-22`. Sustituye a `graph-closure-2026-12-22-verificado` como corte vigente cuando su comprobante, `output/closures/variables-v013-2026-12-22.json`, figure en COMPLETE_LOCAL.

## Límite de consulta y citas · 2026-12-22

Miguel delegó la decisión del límite y pidió actualizar las citas. Cierre: `limite-y-citas-2026-12-22`.

| ID | Resultado |
|---|---|
| GRAPH-FIND-02 | Corregido: 11 documentos vigentes citan las huellas actuales. Sus reglas no cambian |
| GRAPH-FIND-04 | Corregido: Chat enlaza user-message v1.0.2 y Formularios enlaza buttons.actions v1.0.1 |
| GRAPH-FIND-06 | Sin cambio: afecta solo a la etiqueta de nodos históricos en el grafo local |
| Límite de documentos | 96 por defecto, según [DEC-CONSUMPTION-DOCUMENT-LIMIT-001](../../registry/decisions.md) |

## Límites de consulta anteriores a hoy

- INPUT-001 y APP-SHELL-001 superan el máximo de 2 000 000 bytes en las consultas generales y responden LIMIT_EXCEEDED. Ocurría igual en el corte del 17 de diciembre. Su consulta de tokens sí responde.
- LOGOS-001 responde COVERAGE_GAP en tokens, también en el corte anterior.
- DROPDOWN-ITEM-001 en dependencias e ICON-BUTTON-001 en cuatro consultas superaban el límite de 32 documentos. El nuevo valor predeterminado lo resuelve.

## Límites

Acredita vigencia, cobertura e integridad del grafo y del catálogo local. No es QA de Figma, no aprueba contratos y no incluye instalación, publicación, commit ni push.
