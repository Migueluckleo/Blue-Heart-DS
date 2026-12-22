---
contract_schema: "sdd-project/0.2"
contract_id: "CHART-001"
amendment_id: "CTX-VISUALIZACION-2026-12-16-PATTERNS"
name: "Visualización de datos · Patrones de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/chart.contract.v1.0.0.md"
base_contract_id: "CHART-001"
applies_to: ["CHART-001"]
pattern_ids: ["CTX-VISUALIZACION-2026-12-16"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta la coordinación contextual del bloque y enlaza las recetas completas de sus familias."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Visualización de datos · Patrones de uso

## Guía semántica normativa

### CTX-VISUALIZACION-2026-12-16

- **Pregunta primero.** Barras agrupadas comparan; apiladas explican partes y total; líneas muestran tendencia; área una magnitud acumulada; composed compara barra/línea con una unidad; dona proporciones; horizontal ranking; empty ausencia.
- **Datos comparables.** Una escala y unidades compatibles. Conservar cero y huecos; no rellenar una consulta ausente con cero o datos ficticios sin identificar. Filtros, orden y agregación pertenecen al host.
- **Color por identidad.** Roles de serie 1-12 y Otros permanecen estables al filtrar. Income/expense identifican series financieras, no cambian el signo. Etiquetas, leyenda y tabla conservan el mismo rol del dato.
- **Distribución legible.** Dona requiere hasta cinco partes no negativas y total mayor que cero. Agrupar Otros desde el host o presentar tabla; el componente no calcula una agregación automática. Ranking usa una sola serie explícita.
- **Precisión accesible.** Título, periodo y unidad; tooltip como complemento y tabla alternativa para lectura exacta. Mostrar leyenda cuando corresponde; los formatos de moneda no convierten unidades. La paleta conserva sus límites de contraste, sin prometer AA global.

Fuentes: `specs/components/chart.contract.v1.0.0.md` y `specs/foundations/chart.contract.v1.0.0.md`.

Por instancia registrar familia, intención, variante, tamaño, anfitrión, texto, iconos, estado, foco, Slots, datos, tema, resultado y recuperación. Conservar las regiones y operaciones de cada familia según su contrato y enmiendas vigentes.

### Patrones de cada familia

| Familia | Patrón | Receta completa |
|---|---|---|
| CHART-001 | `CHART-001-PATTERN-01` | [Comparar ingresos y egresos](../components/chart.contextual-usage.amendment.v1.0.0.md#chart-001-pattern-01) |
| CHART-001 | `CHART-001-PATTERN-02` | [Explicar distribución de gastos](../components/chart.contextual-usage.amendment.v1.0.0.md#chart-001-pattern-02) |
| CHART-001 | `CHART-001-PATTERN-03` | [Tendencia y datos ausentes](../components/chart.contextual-usage.amendment.v1.0.0.md#chart-001-pattern-03) |
