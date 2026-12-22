---
contract_schema: "sdd-project/0.2"
contract_id: "LOADER-001"
amendment_id: "CTX-FEEDBACK-AYUDA-2026-12-16-PATTERNS"
name: "Feedback, espera y ayuda · Patrones de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/loader.contract.v1.0.0.md"
base_contract_id: "LOADER-001"
applies_to: ["LOADER-001", "LINEAR-PROGRESS-001", "TOAST-001", "TOOLTIP-001"]
pattern_ids: ["CTX-FEEDBACK-AYUDA-2026-12-16"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta la coordinación contextual del bloque y enlaza las recetas completas de sus familias."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Feedback, espera y ayuda · Patrones de uso

## Guía semántica normativa

### CTX-FEEDBACK-AYUDA-2026-12-16

- **Actividad y medida.** Loader expresa actividad sin porcentaje fiable. Linear Progress determinado expresa avance medido; indeterminado conserva una espera de total desconocido. Un temporizador o animación no inventa porcentaje.
- **Resultado y permanencia.** Inline Notification explica una condición junto al contenido. Snackbar confirma brevemente una acción reciente que puede dejarse pasar. Toast comunica un evento/proceso del sistema aunque la persona esté en otro contexto.
- **Duración y cierre propios.** Snackbar usa 6/10 segundos y una ocurrencia sin cola. Toast usa una lista, tres visibles y duración según tipo; warning/error persisten, loading lo controla el host. No trasladar Escape, cola, severidades o loading de una familia a otra. Cerrar un aviso no cancela un proceso de servidor.
- **Ayuda opcional.** Tooltip amplía un disparador ya identificado. Mantener visible lo indispensable para continuar o corregir. La burbuja no contiene controles ni toma foco; el host ancla, abre/cierra y resuelve colisiones.
- **Capas inferiores.** Sigue el patrón aprobado: Floating Actions en selección de tabla desde dos IDs, centrada a 32 px inferiores; Snackbar centrado a 24 px. Evitar colisión mediante contexto o secuencia, sin inventar offsets. Toast conserva su posición superior/final propia.

Fuente compartida vigente: `specs/patterns/feedback.contextual-temporary.amendment.v1.0.0.md` y contratos Loader, Linear Progress, Toast y Tooltip.

Por instancia registrar familia, intención, variante, tamaño, anfitrión, texto, iconos, estado, foco, Slots, datos, tema, resultado y recuperación. Conservar las regiones y operaciones de cada familia según su contrato y enmiendas vigentes.

### Patrones de cada familia

| Familia | Patrón | Receta completa |
|---|---|---|
| LOADER-001 | `LOADER-001-PATTERN-01` | [Actualizar un listado conservando resultados](../components/loader.contextual-usage.amendment.v1.0.0.md#loader-001-pattern-01) |
| LOADER-001 | `LOADER-001-PATTERN-02` | [Guardar mediante Button](../components/loader.contextual-usage.amendment.v1.0.0.md#loader-001-pattern-02) |
| LINEAR-PROGRESS-001 | `LINEAR-PROGRESS-001-PATTERN-01` | [Lote con total conocido](../components/linear-progress.contextual-usage.amendment.v1.0.0.md#linear-progress-001-pattern-01) |
| LINEAR-PROGRESS-001 | `LINEAR-PROGRESS-001-PATTERN-02` | [Fase de preparación sin total](../components/linear-progress.contextual-usage.amendment.v1.0.0.md#linear-progress-001-pattern-02) |
| TOAST-001 | `TOAST-001-PATTERN-01` | [Timbrado masivo en segundo plano](../components/toast.contextual-usage.amendment.v1.0.0.md#toast-001-pattern-01) |
| TOAST-001 | `TOAST-001-PATTERN-02` | [Certificado que requiere atención](../components/toast.contextual-usage.amendment.v1.0.0.md#toast-001-pattern-02) |
| TOOLTIP-001 | `TOOLTIP-001-PATTERN-01` | [Icono de historial en una barra](../components/tooltip.contextual-usage.amendment.v1.0.0.md#tooltip-001-pattern-01) |
| TOOLTIP-001 | `TOOLTIP-001-PATTERN-02` | [Ayuda opcional cerca del borde](../components/tooltip.contextual-usage.amendment.v1.0.0.md#tooltip-001-pattern-02) |
