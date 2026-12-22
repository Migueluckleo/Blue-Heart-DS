---
contract_schema: sdd-project/0.2
amendment_id: SIDEBAR-BETA-001
base_contract_id: SIDEBAR-001
applies_to: [SIDEBAR-001, MENU-ITEM-001]
name: Sidebar y Menu item · Consumo de Beta
type: amendment
status: DELEGATED_FOR_BUILD
version: 1.0.0
last_updated: 2026-12-10
slot_applicability: REQUIRED
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
dependencies: [BETA-001, TOOLTIP-001]
---

# Sidebar y Menu item · Consumo de Beta

Sustituye el indicador fijo de las filas activas expandidas por una instancia de [Beta](beta.contract.v1.0.0.md). La visibilidad heredada de `Show beta` se conserva en esos estados. Los cuatro Slots de Sidebar conservan sus propiedades y Menu item mantiene P-SLOTS NOT_APPLICABLE.

## Guía semántica normativa

- En Menu item vertical expandido se usa Beta Small antes del caret, Sobre color si está activo y Claro si está inactivo. La muestra del Área de trabajo intercambia Flask por Sparkle Fill para la navegación. [Muestra](../../sources/figma-snapshots/beta-2026-12-10/sidebar-example.json)
- En el riel colapsado se usa Beta Compacto Sobre color sobre la esquina superior derecha del icono de navegación. El destino mantiene el nombre accesible y el Tooltip «Nombre · Beta». En Figma, edita el Label de la instancia Tooltip al configurar el destino porque el nombre y el sufijo son texto de prototipo. Web deriva el sufijo y lo anuncia en la descripción del destino.
- Las filas inactivas y colapsadas requieren activación explícita. Figma usa `Show beta in navigation` para estos casos, apagado por defecto, para preservar el comportamiento legado de `Show beta`. Web usa `showBeta={true}` en ambas presentaciones y conserva el default anterior para la fila activa expandida. Las filas horizontales y sub-menús conservan su anatomía.
