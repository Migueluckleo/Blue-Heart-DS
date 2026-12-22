---
contract_schema: "sdd-project/0.2"
contract_id: "LOGOS-001"
amendment_id: "LOGOS-CONTEXTUAL-USAGE-001"
name: "Logos · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/logos.contract.v1.0.0.md"
base_contract_id: "LOGOS-001"
applies_to: ["LOGOS-001"]
related_components: ["HEADER-001", "INLINE-NOTIFICATION-001", "CHARACTERS-001"]
pattern_ids: ["LOGOS-001-PATTERN-01", "LOGOS-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Logos · Guía contextual de uso

Alcance Figma. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](logos.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.identity-and-brand.amendment.v1.0.0.md).

## Guía semántica normativa

Identificar el producto, CONTPAQi o los asistentes mediante arte oficial preservado.

Resolver el set por grupo y product exacto. El formato depende del espacio y del contexto. Los iconos de acción siguen siendo Phosphor, no recortes de una marca.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| LOGOS-001-USE-INTENT-01 | Identificar producto, organización o asistente | Logos | Se elige arte oficial por identidad y formato disponible. |
| LOGOS-001-USE-INTENT-02 | Representar una operación | Icono Phosphor en el control real | La marca no sustituye un glyph de acción. |
| LOGOS-001-USE-INTENT-03 | Identificar una persona | Avatar | Un logo de producto no es identidad de usuario. |
| LOGOS-001-USE-INTENT-04 | Acompañar movimiento del asistente | Characters | Las poses y ciclos son otra familia; Logo sigue siendo arte de marca. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| LOGOS-001-USE-PART-01 | Set | Agrupa identidades administrativas, contables, personas, servicios, CONTPAQi y Beni y Navi. | No elegir por semejanza cromática. |
| LOGOS-001-USE-PART-02 | Product | Valor exacto dentro del set. | No fabricar combinaciones con cualquier nombre de producto. |
| LOGOS-001-USE-PART-03 | Type | Vertical, horizontal o isotipo donde existe. | No recortar horizontal para obtener isotipo. |
| LOGOS-001-USE-PART-04 | Mode corporativo | Composición real para el fondo según disponibilidad del producto. | No deducir dark de un tema oscuro global. |
| LOGOS-001-USE-PART-05 | Firma Beni/Navi | Sin firma o CONTPAQi según las variantes oficiales. | No añadir un texto independiente como firma improvisada. |
| LOGOS-001-USE-PART-06 | SVG original | Conserva formas, máscaras, fills y proporción; cero bindings de arte. | No sustituir colores de marca por tokens genéricos. |

### Variantes, tamaños, superficie e iconos

Seis sets y 75 variantes vigentes: administrativos 24, contables 21, personas 12, servicios 6, CONTPAQi 8 y Beni y Navi 4. Productos: vertical/horizontal/isotipo donde existe. Corporativo: parejas product/Mode reales; Beni y Navi: product y Firma. No formar un producto cartesiano inexistente.

### Combinaciones reales de producto y formato

La selección respeta la matriz delegada de 75 variantes; no se multiplican libremente product, type, Mode y Firma.

| Set | Product exacto | Combinaciones existentes |
|---|---|---|
| administrativos | comercial_premium | type=vertical; type=horizontal; type=isotipo |
| administrativos | comercial_pro | type=vertical; type=horizontal; type=isotipo |
| administrativos | comercial_start | type=vertical; type=horizontal; type=isotipo |
| administrativos | mi_factura | type=vertical; type=horizontal; type=isotipo |
| administrativos | cfdi_facturacion | type=vertical; type=horizontal; type=isotipo |
| administrativos | vende | type=vertical; type=horizontal; type=isotipo |
| administrativos | timbra | type=vertical; type=horizontal; type=isotipo |
| administrativos | factura_electronica | type=vertical; type=horizontal; type=isotipo |
| contables | conecta_tu_banco | type=vertical; type=horizontal; type=isotipo |
| contables | xml_en_linea | type=vertical; type=horizontal; type=isotipo |
| contables | contabilidad | type=vertical; type=horizontal; type=isotipo |
| contables | tesoreria | type=vertical; type=horizontal; type=isotipo |
| contables | optimiza | type=vertical; type=horizontal; type=isotipo |
| contables | bancos | type=vertical; type=horizontal; type=isotipo |
| contables | anticipa | type=vertical; type=horizontal; type=isotipo |
| personas | nominas | type=vertical; type=horizontal; type=isotipo |
| personas | colabora | type=vertical; type=horizontal; type=isotipo |
| personas | evalua | type=vertical; type=horizontal; type=isotipo |
| personas | kursa | type=vertical; type=horizontal; type=isotipo |
| servicios | respaldos | type=vertical; type=horizontal; type=isotipo |
| servicios | VDI | type=isotipo; type=horizontal; type=vertical |
| CONTPAQi | CONTPAQi | Mode=dark; Mode=light; Mode=light2 |
| CONTPAQi | Mi CONTPAQi | Mode=light; Mode=dark; Mode=light2 |
| CONTPAQi | Portal Web | Mode=light |
| CONTPAQi | Mi Gestión | Mode=light |
| Beni y Navi | Beni | Firma=Sin firma; Firma=CONTPAQi |
| Beni y Navi | Navi | Firma=Sin firma; Firma=CONTPAQi |

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| LOGOS-001-USE-CONFIG-01 | administrativos · 24 | Elegir el producto administrativo exacto y un formato que exista en su matriz. | No formar un producto cartesiano libre de set/product/type. |
| LOGOS-001-USE-CONFIG-02 | contables · 21 | Seleccionar identidad contable correcta con su arte autorizado. | No teñir otra marca para hacerla contable. |
| LOGOS-001-USE-CONFIG-03 | personas · 12 | Identidades del grupo Personas según inventario. | No confundir color de marca con estado de recurso humano. |
| LOGOS-001-USE-CONFIG-04 | servicios · 6 | Productos de Servicios que ofrece la familia. | No inventar alternativas verticales ausentes. |
| LOGOS-001-USE-CONFIG-05 | CONTPAQi · 8 | Pares corporativos reales de product y Mode. | No afirmar que light/light2 están disponibles en todos los productos. |
| LOGOS-001-USE-CONFIG-06 | Beni y Navi · 4 | Elegir asistente y firma autorizada. | No mezclar personaje de uno con firma del otro. |
| LOGOS-001-USE-CONFIG-07 | 75 variantes | Suma vigente de seis sets; disponibilidad manda sobre ejes teóricos. | No multiplicar todos los valores de los parámetros. |
| LOGOS-001-USE-CONFIG-08 | Alcance Figma | Familia general sin export React público ni galería PO general. | No inventar un componente web Logos por disponer de SVG. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| LOGOS-001-USE-COPY-01 | Logo | Nombre oficial del producto | El alt identifica una marca si aporta información. |
| LOGOS-001-USE-COPY-02 | Haz clic en el logo | Ir a Inicio, solo si existe ese destino real | La acción la nombra el control anfitrión. |
| LOGOS-001-USE-COPY-03 | CONTPAQI o vdi genérico | CONTPAQi y VDI según el valor oficial | Conserva nomenclatura y mayúsculas exactas. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| LOGOS-001-USE-STATE-01 | Identidad elegida | Producto y formato provienen de la matriz disponible. | Conservar nombre y arte coherentes. |
| LOGOS-001-USE-STATE-02 | Fondo claro / composición alternativa | Elegir Mode solo si existe para ese producto. | No recolorear manualmente para ganar contraste. |
| LOGOS-001-USE-STATE-03 | Cambio de producto | El host cambia la identidad completa cuando cambia el contexto real. | No usar otro logo para decorar una sección del mismo producto. |
| LOGOS-001-USE-STATE-04 | Decorativo | La identidad ya está expresada y no añade información. | El contexto puede evitar anuncio duplicado. |
| LOGOS-001-USE-STATE-05 | Dentro de enlace | El control anfitrión define destino y nombre accesible. | Logo no crea navegación implícita. |
| LOGOS-001-USE-STATE-06 | Excepciones web | Header y el isotipo embebido en Inline Notification tienen reglas documentadas. | No extender esas excepciones a toda la familia. |

#### Comportamiento que ya ofrece la implementación

Familia de consumo Figma, sin export React público ni galería PO general. Header y el isotipo embebido de Inline Notification tienen excepciones documentadas; no amplían toda la familia a web. Conservar geometría, máscaras, fills, proporciones y cero bindings de arte.

#### Teclado, foco y acceso

Si identifica una acción o enlace, el anfitrión nombra el destino; de otro modo puede ser decorativo según contexto. Conservar legibilidad sobre el fondo adecuado y texto completo. Mode de marca elige arte, no instala un modo oscuro de la app.

### Patrones de producto

<a id="logos-001-pattern-01"></a>

#### LOGOS-001-PATTERN-01 · Identidad de producto en Header

**Cuándo usar.** Una plataforma debe mostrar la marca del producto actual.

**Antes de interactuar.** Resolver set/product y formato oficial; usar el recurso permitido por la receta de Header y altura 40/44/48 con ancho proporcional.

**Interacción.** Integrar el arte sin bindings de color ni modificaciones de paths; aportar alt y destino solo si se define un enlace real.

**Resultado.** El Header identifica el producto junto a versión, empresa y cuenta, sin convertir la marca en una acción ambigua.

**Error y recuperación.** Si falta la combinación solicitada, registrar ausencia y resolver con una variante existente autorizada; no redibujar una marca.

**Teclado y foco.** El arte no añade foco; un enlace que lo contenga conserva nombre y destino del host.

**Evita.** Estirar el logo para ocupar el ancho disponible, aplicar brand al SVG o atribuir a Logos una API React general.

<a id="logos-001-pattern-02"></a>

#### LOGOS-001-PATTERN-02 · Identidad corporativa sobre superficie

**Cuándo usar.** Una pieza usa Mi CONTPAQi, Mi Gestión o Portal Web en un contexto de marca.

**Antes de interactuar.** Comprobar la pareja product/Mode existente y el fondo que permite leerla; los SVG corporativos originales conservan sus colores.

**Interacción.** Usar formato y proporciones reales, sin inferir variantes oscuras por el resto del tema.

**Resultado.** La composición conserva lectura y firma según identidad elegida; no crea un modo oscuro de la app.

**Error y recuperación.** Si la superficie no funciona con las variantes disponibles, revisar el contexto o pedir una fuente de marca adecuada.

**Teclado y foco.** Cuando es informativo, alt o contexto identifican la marca sin inventar interacción.

**Evita.** Crear un isotipo recortando horizontal, añadir una firma escrita o repintar para forzar contraste.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| LOGOS-001-USE-LAYOUT-01 | Proporción y espacio | El contenedor se adapta al arte oficial, no al revés. | No deformar, recortar o reconstruir firmas. |
| LOGOS-001-USE-LAYOUT-02 | Fondo inmediato | Verificar legibilidad con una combinación realmente existente. | No suponer que todas las marcas tienen light, light2 y dark. |
| LOGOS-001-USE-LAYOUT-03 | Ámbitos de consumo | Figma general; web solo excepciones concretas documentadas. | No prometer componentes, bindings o galerías públicas que no existen. |
| LOGOS-001-USE-LAYOUT-04 | Tema del producto | Puede cambiar la UI, pero el arte conserva sus colores originales. | No convertir el logotipo en otro token editable del tema. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Producto correcto, combinación disponible, recurso, fondo y uso como identidad o acción.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `set` | Requerida en su caso: `6 sets oficiales` | administrativos/contables/personas/servicios/CONTPAQi/Beni y Navi según identidad, no por color. |
| `product` | Requerida en su caso: `valor exacto del set` | Valor exacto dentro de su set; conservar VDI en mayúsculas. |
| `type` | Requerida en su caso: `vertical/horizontal/isotipo` | vertical/horizontal/isotipo solo en los productos que ofrecen esa combinación. |
| `Mode` | Requerida en su caso: `combinación corporativa disponible` | Composición corporativa existente para el fondo; light/light2 no están disponibles para todos los productos. |
| `Firma` | Requerida en su caso: `Sin firma/CONTPAQi` | En Beni y Navi: Sin firma o CONTPAQi; conservar el arte completo. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **LOGOS-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: header, inline-notification, characters.

## API tipada de referencia

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/logos.contract.v1.0.0.md` · SHA-256 `de41cf0cd7fa69b7a5d7d0eb86402dc0523bffcf325e57d3a6506be97f0b3559`.
- `specs/components/logos.corporate-svg.amendment.v1.0.0.md` · SHA-256 `7587dd7fa58f2115c86410481bf7ec4686e595bff8fa3bb63b1ae8811879808c`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
