---
contract_schema: "sdd-project/0.2"
contract_id: "CHARACTERS-001"
amendment_id: "CHARACTERS-CONTEXTUAL-USAGE-001"
name: "Characters · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/characters.contract.v1.0.0.md"
base_contract_id: "CHARACTERS-001"
applies_to: ["CHARACTERS-001"]
related_components: ["CHAT-001", "CONVERSATION-RESPONSE-001", "LOGOS-001", "LOADER-001"]
pattern_ids: ["CHARACTERS-001-PATTERN-01", "CHARACTERS-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Characters · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](characters.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.identity-and-brand.amendment.v1.0.0.md).

## Guía semántica normativa

Acompañar un estado del asistente con su identidad y movimiento oficiales.

BENI Standby acompaña espera; NAVI Analysis acompaña análisis. El estado real necesita texto del host. Logos identifica marca; Characters no es una barra de progreso ni una confirmación.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHARACTERS-001-USE-INTENT-01 | Acompañar un estado del asistente | Characters | La identidad visual complementa texto y contexto del host. |
| CHARACTERS-001-USE-INTENT-02 | Identificar producto o firma | Logos | La marca tiene arte y combinaciones propias, no fases de movimiento. |
| CHARACTERS-001-USE-INTENT-03 | Medir actividad o porcentaje | Loader / Linear Progress | Las poses no expresan avance ni plazo. |
| CHARACTERS-001-USE-INTENT-04 | Presentar una respuesta enviada | Conversation Response | Combina autoría, texto y resultados; no basta una ilustración animada. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHARACTERS-001-USE-PART-01 | BENI Standby | Identidad y poses oficiales del asistente en espera. | No presentarlo como estado de error o confirmación. |
| CHARACTERS-001-USE-PART-02 | NAVI Analysis | Identidad y poses oficiales de análisis. | No sustituir nombre o estado textual por movimiento. |
| CHARACTERS-001-USE-PART-03 | Frame | Pose del conjunto seleccionado. | No leer el número de pose como fase de un servicio. |
| CHARACTERS-001-USE-PART-04 | Playing | Reproduce el ciclo oficial si el contexto lo requiere. | No asumir que true es obligatorio o el default. |
| CHARACTERS-001-USE-PART-05 | Escala SVG | Ancho y alto conservan proporción del viewBox. | No deformar el personaje para rellenar una tarjeta. |
| CHARACTERS-001-USE-PART-06 | Label | Aporta un nombre si la ilustración añade información; ausente es decorativa. | No duplicar un anuncio de estado ya presente. |

### Variantes, tamaños, superficie e iconos

BENI tiene fases 01-06; NAVI 01-07. Fase inicial 01. playing=false por defecto en el componente público. Los colores de identidad se conservan en los cuatro temas; no se recolorean con la marca. Ancho y alto mantienen la relación del viewBox.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHARACTERS-001-USE-CONFIG-01 | character=beni | Usar BENI cuando corresponde esa identidad del flujo. | No renombrarlo como NAVI manteniendo el mismo arte. |
| CHARACTERS-001-USE-CONFIG-02 | character=navi | Usar NAVI para la identidad de análisis prevista. | No elegirlo solo por el color de otra marca. |
| CHARACTERS-001-USE-CONFIG-03 | BENI frames 01-06 | Poses existentes del conjunto; estática inicial 01. | No añadir una séptima pose sintetizada. |
| CHARACTERS-001-USE-CONFIG-04 | NAVI frames 01-07 | Poses existentes del conjunto; estática inicial 01. | No interpretarlas como siete pasos completados. |
| CHARACTERS-001-USE-CONFIG-05 | playing=false | Pose fija por defecto; apropiada si no se necesita movimiento continuo. | No reproducir para llamar atención sin función. |
| CHARACTERS-001-USE-CONFIG-06 | playing=true | Acompañamiento animado mediante ciclo de fuente; ofrecer parada desde el host. | No confundir fin de ciclo con respuesta lista. |
| CHARACTERS-001-USE-CONFIG-07 | width / height | Escalar proporcionalmente; si se omite alto con ancho numérico, se deriva. | No recortar partes del arte para crear variantes. |
| CHARACTERS-001-USE-CONFIG-08 | Cuatro temas | Conservar colores de identidad de BENI/NAVI. | No recolorear con el brand de Contable, Servicios u otro modo. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHARACTERS-001-USE-COPY-01 | BENI como única espera | Preparando tu consulta | El texto explica una actividad real. |
| CHARACTERS-001-USE-COPY-02 | Pose 06 = completado | Resultado listo solo cuando lo confirma el host | Las fases son dibujo, no contrato de negocio. |
| CHARACTERS-001-USE-COPY-03 | Animación sin control | Pausar animación cuando se ofrece un bucle continuo | La reproducción necesita una salida compatible con el anfitrión. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHARACTERS-001-USE-STATE-01 | Pose estática | Frame elegido y playing=false. | Se conserva identidad sin prometer actividad. |
| CHARACTERS-001-USE-STATE-02 | Reproducción | Ciclo BENI de 5801 ms o NAVI de 6300 ms de fuente. | No vincular esos tiempos a la duración del servicio. |
| CHARACTERS-001-USE-STATE-03 | Movimiento reducido | La implementación conserva una fase estática elegida. | No forzar reproducción con estilos para saltar esa preferencia. |
| CHARACTERS-001-USE-STATE-04 | Pausa del host | Una vía externa permite detener el bucle cuando está activado. | No atribuir al SVG un botón interno que no existe. |
| CHARACTERS-001-USE-STATE-05 | Proceso terminado | El host cambia estado textual y contenido real. | No interpretar una sonrisa o el cierre de un ciclo como éxito. |
| CHARACTERS-001-USE-STATE-06 | Dentro de Chat | Chat Standby activa BENI y no expone una prop directa de pausa. | Registrar ese límite de integración; no afirmar que ya se resolvió desde la API Chat. |

#### Comportamiento que ya ofrece la implementación

El ciclo web traduce la fuente a 5801 ms BENI y 6300 ms NAVI. El host puede activar playing y debe permitir detener un bucle continuo. Movimiento reducido deja estática la pose elegida. Una fase no es un porcentaje ni un estado del backend.

#### Teclado, foco y acceso

Decorativo por defecto; label crea una imagen con nombre cuando aporta información adicional. El SVG no toma foco. Evitar distracción o comunicar loading solo con el personaje; acompañar con estado textual.

### Patrones de producto

<a id="characters-001-pattern-01"></a>

#### CHARACTERS-001-PATTERN-01 · Estado de análisis del asistente

**Cuándo usar.** El producto prepara una respuesta con identidad NAVI.

**Antes de interactuar.** Definir texto del estado real, decidir si el movimiento aporta y conservar arte oficial.

**Interacción.** Si se activa playing, reproducir el ciclo de fuente sin estimar porcentaje; el host ofrece una forma de detener el bucle.

**Resultado.** Al llegar la respuesta, presentar el contenido y retirar o cambiar el estado de espera según el flujo real.

**Error y recuperación.** Ante fallo, comunicar error y recuperación en texto, sin dejar la animación como única explicación.

**Teclado y foco.** El SVG no toma foco; el control de pausa externo sí tiene nombre y foco si se utiliza.

**Evita.** Inferir respuesta terminada por la última pose o usar un personaje como sustituto de un Loader que comunica actividad.

<a id="characters-001-pattern-02"></a>

#### CHARACTERS-001-PATTERN-02 · Bienvenida estática con identidad

**Cuándo usar.** Una pantalla necesita acompañamiento del asistente sin un proceso activo.

**Antes de interactuar.** Elegir character y frame oficiales y mantener playing=false; decidir si label aporta o duplica la identidad del contexto.

**Interacción.** Mostrar la pose proporcionada, escalada sin deformar y conservando sus colores.

**Resultado.** La persona reconoce al asistente sin interpretar que ya se está ejecutando una consulta.

**Error y recuperación.** Si el contexto exige movimiento reducido, la versión estática conserva significado y contenido de ayuda.

**Teclado y foco.** La ilustración permanece fuera de Tab; los controles de continuar o redactar siguen su propia semántica.

**Evita.** Animar automáticamente como llamada de atención, usar color de marca para teñir el SVG o inventar un nuevo personaje.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHARACTERS-001-USE-LAYOUT-01 | Proporción | Mantener viewBox y relación ancho/alto; escalar sin recortes. | No estirar para igualar la altura de una tarjeta vecina. |
| CHARACTERS-001-USE-LAYOUT-02 | Movimiento | La animación acompaña y puede detenerse; no determina el alto del contenido. | No bloquear la tarea esperando un ciclo completo. |
| CHARACTERS-001-USE-LAYOUT-03 | Autoría | Nombre del agente y estado textual mantienen significado independiente del dibujo. | No depender de una pose para distinguir error o éxito. |
| CHARACTERS-001-USE-LAYOUT-04 | Límites de integración | Registrar lo que expone Characters y lo que expone el componente anfitrión. | No prometer una pausa configurable en Chat cuando su API no la ofrece. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Identidad correcta, estado textual, cuándo reproducir, pausa y comienzo/fin del proceso real.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `playing` | Opcional: `boolean` | Activa el ciclo fuente; false permite pose fija. El host ofrece control de parada si es continuo. |
| `label` | Opcional: `string` | Solo si añade información útil; sin label es decorativo. |
| `character` | Requerida en su caso: `'beni'` | beni o navi; identifica qué set de poses se utiliza. |
| `frame` | Opcional: `Exclude<CharacterFrame, '07'>` | 01-06 en BENI y 01-07 en NAVI; pose, no estado de negocio. |
| `width` | Opcional: `SVG width` | Escala el SVG preservando su proporción; no inventa un tamaño semántico. |
| `height` | Opcional: `SVG height` | Al omitirlo con width numérico se deriva de la proporción; no deformar el arte. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **4 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `characters/color/beni/body` | Roles de contenido/estado/superficie. |
| `characters/color/navi/body` | Roles de contenido/estado/superficie. |
| `characters/color/navi/shadow` | Roles de contenido/estado/superficie. |
| `characters/color/shared/features` | Roles de contenido/estado/superficie. |

### Registro para Autocontenida y Portable

Resolver familia **CHARACTERS-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat, conversation-response, logos, loader.

## API tipada de referencia

```tsx
export type CharacterFrame = '01' | '02' | '03' | '04' | '05' | '06' | '07';
```

```tsx
export type CharactersProps = Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> & {
  /** Opt in to the source loop. Reduced motion keeps the selected pose. */
  playing?: boolean;
  /** The illustration is decorative when no label is provided. */
  label?: string;
} & (
  | { character: 'beni'; frame?: Exclude<CharacterFrame, '07'> }
  | { character: 'navi'; frame?: CharacterFrame }
);
```

### Defaults observados en React

```tsx
Characters({ character, frame = '01', playing = false, label, className,
  width = artwork.width, height, ...props })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/characters.contract.v1.0.0.md` · SHA-256 `1c77b3bf880ee220ddfc6d548c091b762c6937bbd7d78c62849b7bb7ff90e8f9`.
- `implementations/web/src/components/characters.tsx` · SHA-256 `20138fb65ad44fe316b92bb69e8abc603c78ccf19a9045667b57a49cece84d04`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
