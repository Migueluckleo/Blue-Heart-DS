---
contract_schema: sdd-project/0.2
amendment_id: DESKTOP-CONTROL-SIZING-001
base_contract_id: BUTTON-001
applies_to: [BUTTON-001, ICON-BUTTON-001, INPUT-001, SEARCH-001]
name: Tamaño de controles en desktop
type: amendment
version: 1.0.0
status: SUPERSEDED
superseded_by: DESKTOP-CONTROL-SIZING-002
last_updated: 2026-12-08
slot_applicability: NOT_APPLICABLE
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
---

# Tamaño de controles en desktop

La indicación explícita del 8 de diciembre de 2026 establece `medium` por defecto para Button, Input, Search e Icon Button al componer interfaces desktop. Precisa las reglas de tamaño de [Buttons](../components/buttons.contextual-usage.amendment.v1.0.3.md), [Icon Button](../components/icon-button.contextual-usage.amendment.v1.0.0.md), [Input](../components/input.contextual-usage.amendment.v1.0.1.md) y [Search](../components/search.contract.v1.0.0.md). P-SLOTS `NOT_APPLICABLE` porque la regla elige un tamaño de controles existentes.

## Guía semántica normativa

- **DESKTOP-SIZE-01.** Usa `medium` (40 px de alto) para Button, Icon Button, Input y Search en nuevas composiciones desktop de uso general. Especifica `size="medium"` en React y `size=medium` en la instancia Figma. Mantén la escala dentro de un mismo grupo de controles. La altura de Input y Search se refiere al campo, sin contar Label ni ayuda.
- **DESKTOP-SIZE-02.** Reserva `small` (32 px de alto) para controles locales de menor jerarquía, por ejemplo una acción secundaria o un filtro auxiliar dentro de una card. La ubicación dentro de una card por sí sola no determina el tamaño. Una acción principal, un campo de captura principal o el buscador principal de una card parten de `medium`. Comprueba que el control siga siendo reconocible y fácil de activar.
- **DESKTOP-SIZE-03.** Aplica los tamaños explícitos de las recetas documentadas cuando existan, por ejemplo [Search small dentro de Dropdown menu](../components/dropdown-menu.search.amendment.v1.0.0.md). Las variantes, tokens y valores predeterminados del componente base conservan su contrato. Esta regla gobierna la elección de tamaño en la composición desktop.

## Traspaso y QA

La skill que genera el prototipo consulta esta enmienda para cualquiera de las cuatro familias y registra el tamaño explícito por instancia, con el motivo de uso local para `small`. La skill que construye en Figma recupera la misma fuente y verifica la variante de cada instancia. Comprueba controles generales `medium`, controles auxiliares `small` y la precedencia de una receta con tamaño explícito. [QA documental](../../qa/contracts/desktop-control-sizing.v1.0.0.review.md).
