---
contract_schema: sdd-project/0.2
contract_id: ICON-BUTTON-GHOST-INVERSE-001
name: Icon Button · Ghost Inverse
type: amendment
status: DELEGATED_FOR_BUILD
version: 1.0.0
applies_to: [ICON-BUTTON-001]
amends: [ICON-BUTTON-001]
target_file_key: yZsIpXywybsPDytjolwcP4
target_node_ids: ["59:78"]
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
slot_applicability: NOT_APPLICABLE
source_data_ref: specs/tokens/icon-button.ghost-inverse.v1.0.0.json
source_data_digest_sha256: a25b52b433e11c9b5ba6adb260d7a8d25ea30a6d752aa0b4bad4e59ab90e91a2
data_refs: [specs/tokens/icon-button.ghost-inverse.v1.0.0.json, specs/data/icon-button.ghost-inverse.v1.0.0.json]
dependencies: [ICON-BUTTON-001, FOUNDATIONS-BLUEHEART-VARIABLES-001, DOT-001]
amendment_id: ICON-BUTTON-GHOST-INVERSE-001
base_contract_id: ICON-BUTTON-001
---

# Icon Button Ghost Inverse

Solicitud explícita del 4 de diciembre de 2026. El [set del Área de trabajo](https://www.figma.com/design/M7R0yrVYgJYGKB7JvJMd1C/AI-Blueheart-DS-%7C-Area-de-trabajo?node-id=59-78) aporta la [matriz observada y sus aliases](../../sources/figma-snapshots/icon-button-ghost-inverse-2026-12-04/source.json). El destino es el [set Ghost oficial](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=59-78), página Icon Buttons. La enmienda amplía el [contrato de Icon Button](icon-button.contract.v1.0.0.md) con un segundo valor de superficie en Ghost.

## Configuración

- Figma expone `surface=default|inverse` en Ghost, con `default` como valor inicial. Las 30 variantes base conservan sus IDs y reciben `surface=default`. La matriz inverse agrega 30 variantes con tres tamaños, dos valores de `selected` y cinco estados. El set Ghost contiene 60 variantes y la familia, 120.
- `small` mide 32 × 32 px con icono de 16 px, `medium` 40 × 40 px con icono de 20 px y `large` 48 × 48 px con icono de 24 px. Conserva los bindings de medida, radio y espaciado de Ghost. P-SLOTS `NOT_APPLICABLE` porque el icono intercambiable y el Dot opcional forman parte de una anatomía fija.
- El icono inicial es Bell Outline/Light de Phosphor. `Icon` permite intercambiarlo. `Show badge` inicia apagado y expone el Dot local. Small usa punto de notificación y medium/large conservan el Dot de conteo. El anfitrión comunica a tecnologías de asistencia cualquier conteo relevante.
- El anillo de foco conserva 2 px de trazo interior, contorno de 12 px de radio y un rectángulo 8 px mayor que el botón en cada eje. El área del botón queda separada del trazo visible. Figma conserva la interacción `ON_HOVER` observada de small/default sin selección hacia small/hover inverse.
- Usa Inverse sobre fondos oscuros, por ejemplo un control de cierre en Snackbar. Usa Ghost base sobre fondos claros. Da al botón un nombre accesible que identifique la acción. Usa `selected` y `aria-pressed` para alternancias. La superficie la elige el anfitrión.

## Estados y color

Las celdas indican el sufijo del token. Fondo usa `icon-button/color/bg/`, icono usa `icon-button/color/icon/` y anillo usa `icon-button/color/stroke/`. «Transparente» corresponde a la ausencia de relleno en Figma.

| Estado | Fondo libre | Icono libre | Fondo seleccionado | Icono seleccionado | Anillo |
|---|---|---|---|---|---|
| default | Transparente | inverse-ghost-default | inverse-selected | inverse-selected | — |
| hover | inverse-hover | inverse-ghost-default | inverse-selected-hover | inverse-selected | — |
| pressed | inverse-pressed | inverse-ghost-default | inverse-selected | inverse-selected | — |
| focus | Transparente | inverse-ghost-default | inverse-selected | inverse-selected | inverse-focus |
| disabled | Transparente | inverse-disabled | inverse-disabled | inverse-disabled | — |

| Token de componente | Alias semántico | Primitiva |
|---|---|---|
| `icon-button/color/icon/inverse-ghost-default` | `neutral-muted` | `neutral/300` |
| `icon-button/color/icon/inverse-disabled` | `neutral-medium` | `neutral/500` |
| `icon-button/color/icon/inverse-selected` | `neutral-maximum` | `neutral/900` |
| `icon-button/color/bg/inverse-hover` | `neutral-intense` | `neutral/700` |
| `icon-button/color/bg/inverse-pressed` | `neutral-strong` | `neutral/600` |
| `icon-button/color/bg/inverse-selected` | Acento de marca del modo | Nivel /200 de la marca |
| `icon-button/color/bg/inverse-selected-hover` | `neutral-base` | `neutral/100` |
| `icon-button/color/bg/inverse-disabled` | `neutral-intense` | `neutral/700` |
| `icon-button/color/stroke/inverse-focus` | Acento de marca del modo | Nivel /200 de la marca |

Contable usa `brand-accent → blue/200`, Administrativo `brand-administrativo-accent → green/200`, Servicios `brand-servicios-accent → orange/200` y Personas `brand-personas-accent → purple/200`. Los nueve tokens son `COLOR` de la colección `component`, con `scopes=[]` y sintaxis WEB `var(--icon-button-…)`. El [JSON delegado de tokens](../tokens/icon-button.ghost-inverse.v1.0.0.json) fija IDs oficiales, aliases y modos. El [JSON delegado de variantes](../data/icon-button.ghost-inverse.v1.0.0.json) fija los bindings por combinación y los IDs de ambas bibliotecas.

## Web y QA

```tsx
<IconButton variant="ghost" surface="inverse" label="Cerrar aviso" onClick={closeNotice} />
```

`surface` es opcional y se aplica a Ghost. Las demás variantes usan la superficie base. El botón nativo conserva activación por teclado, nombre accesible y semántica `disabled`. Web aplica las recetas canónicas para hover, presión del puntero y foco visible por teclado. `previewState` permite revisar un estado en el catálogo. La ficha web se genera a partir de la API, el ejemplo y el registro.

El QA de este alta coteja la matriz completa en Figma y web, comprueba `Icon` y `Show badge`, y valida que cada pintura se resuelva con un token de Icon Button en los cuatro temas. La [lectura posterior de Figma](../../implementations/figma/icon-button-ghost-inverse-2026-12-04/readback.json) fija los bindings y las dependencias. La única dependencia remota observada del set inverse es Phosphor.

