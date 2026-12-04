---
contract_schema: sdd-project/0.2
contract_id: BUTTON-TEXT-INVERSE-001
name: Button Text Inverse
type: amendment
status: DELEGATED_FOR_BUILD
version: 1.0.0
applies_to: [BUTTON-001]
amends: [BUTTON-001]
target_file_key: yZsIpXywybsPDytjolwcP4
target_node_ids: ["23:1070"]
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
slot_applicability: NOT_APPLICABLE
source_data_ref: specs/tokens/button.text-inverse.v1.0.0.json
source_data_digest_sha256: 22240f94d63bb4561b61a860bc1dee9e392476118660f4b69e275e02e7cee1c3
data_refs: [specs/tokens/button.text-inverse.v1.0.0.json, specs/data/button.text-inverse.v1.0.0.json]
dependencies: [BUTTON-001, FOUNDATIONS-BLUEHEART-VARIABLES-001, LOADER-001]
amendment_id: BUTTON-TEXT-INVERSE-001
base_contract_id: BUTTON-001
---

# Button Text Inverse

El [set del Área de trabajo](https://www.figma.com/design/M7R0yrVYgJYGKB7JvJMd1C/AI-Blueheart-DS-%7C-Area-de-trabajo?node-id=23-1070) aporta las [variantes y aliases observados](../../sources/figma-snapshots/button-text-inverse-2026-12-04/source.json). La solicitud del 4 de diciembre de 2026 extiende [Buttons](buttons.contract.v1.0.0.md) con el eje `surface` en el [set Text oficial](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=23-1070). La guía [de uso contextual vigente](buttons.contextual-usage.amendment.v1.0.3.md) conserva su precedencia para intención, jerarquía y teclado.

## Configuración y comportamiento

- Usa Text Inverse para acciones locales terciarias sobre fondos oscuros, por ejemplo una acción en una notificación oscura. En Figma usa `surface=inverse`. En React usa `<Button variant="text" surface="inverse" label="Deshacer cambio" />`. La superficie inicial es `default`; el anfitrión elige la superficie.
- Tres tamaños de control `small` 32 px, `medium` 40 px y `large` 48 px. Los seis estados son default, hover, pressed, focus, loading y disabled. Las 18 combinaciones nuevas mantienen ancho HUG, padding, radio, tipografía Manrope y tamaños de icono de la variante base. El set Text queda con 36 variantes y la familia con 108.
- Label se edita en la instancia. Los iconos izquierdo y derecho son opcionales, comienzan apagados y admiten intercambio independiente. Su original predeterminado es Phosphor PlusCircle Outline/Light. Sus cajas miden 16, 20 o 24 px según el tamaño del control. P-SLOTS `NOT_APPLICABLE` por anatomía fija con propiedades acotadas.
- Loading sustituye los iconos por el Loader local `on-color`, con tamaño `extra-small`, `small` o `medium` para Button small, medium o large. Web conserva el espacio de contenido, comunica `aria-busy` y bloquea activaciones mientras dura la carga. La etiqueta de carga se comunica con un gerundio y elipsis.
- Conserva foco de teclado, sin asimilarlo al hover. El anillo de 2 px conserva el radio y el desplazamiento de la variante base. Figma documenta los fotogramas de estado inverse. La referencia no incluye reacciones de prototipo en esos 18 originales. Web resuelve los estados con el botón nativo.
- Las demás variantes de Button usan la superficie base. Text conserva su semántica de acción y Link conserva el patrón de navegación.

## Estados y tokens

Los nombres de la tabla están bajo `button/color/`. Un fondo transparente corresponde a relleno vacío en Figma.

| Estado | Fondo | Etiqueta | Iconos o Loader | Foco |
|---|---|---|---|---|
| default | Transparente | text/inverse-brand | icon/inverse-brand | — |
| hover | bg/inverse-hover | text/inverse-brand | icon/inverse-brand | — |
| pressed | bg/inverse-pressed | text/inverse-brand | icon/inverse-brand | — |
| focus | Transparente | text/inverse-brand | icon/inverse-brand | stroke/inverse-focus |
| loading | Transparente | text/inverse-brand | Loader on-color | Se conserva si web mantiene foco de teclado |
| disabled | Transparente | text/inverse-disabled | icon/inverse-disabled | — |

`text/inverse-brand`, `icon/inverse-brand` y `stroke/inverse-focus` apuntan al acento del modo. Contable usa `brand-accent → blue/200`, Administrativo `brand-administrativo-accent → green/200`, Servicios `brand-servicios-accent → orange/200` y Personas `brand-personas-accent → purple/200`. `bg/inverse-hover → neutral-intense → neutral/700`; `bg/inverse-pressed → neutral-strong → neutral/600`; texto e icono disabled apuntan a `neutral-medium → neutral/500`. El Loader conserva sus tokens propios.

El [JSON de tokens](../tokens/button.text-inverse.v1.0.0.json) delega los siete colores internos de `component`, con `scopes=[]` y codeSyntax WEB. El [JSON de variantes](../data/button.text-inverse.v1.0.0.json) delega los bindings por estado, los destinos del Loader y los IDs de fuente y destino. La [lectura posterior](../../implementations/figma/button-text-inverse-2026-12-04/readback.json) registra la resolución real de Figma.

## Aceptación

Cotejar las 18 variantes, conservar los 18 IDs base y el predeterminado, comprobar Label y los dos iconos desde instancias, verificar Loader, anillo, tokens internos y cadenas de alias en los cuatro modos. Probar foco, activación, carga y disabled con Chrome. Registrar el contraste de texto sobre las superficies revisadas. En Administrativo, los colores fuente de pressed calculan aproximadamente 4,44:1; los valores originales se conservan.
