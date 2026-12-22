# Characters · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHARACTERS-001` · API local 0.1.0 · categoría identidad.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/characters.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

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

## Uso sin backend

BENI Standby y NAVI Analysis reproducen los ciclos observados. El anfitrión controla la reproducción. La selección de fase y la preferencia de movimiento reducido permiten mostrar una pose fija.

```tsx
'use client';

import { useState } from 'react';
import { Button, Characters } from '@/index';

export function CharactersExample() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="my-4 grid gap-4">
      <div className="flex flex-wrap items-end gap-6">
        <figure className="grid justify-items-center gap-2">
          <Characters character="beni" playing={playing} width={118}/>
          <figcaption>BENI Standby</figcaption>
        </figure>
        <figure className="grid justify-items-center gap-2">
          <Characters character="navi" playing={playing} width={118}/>
          <figcaption>NAVI Analysis</figcaption>
        </figure>
      </div>
      <div>
        <Button size="small" variant="secondary"
          label={playing ? 'Detener animaciones' : 'Reproducir animaciones'}
          onClick={() => setPlaying(value => !value)}/>
      </div>
      <details>
        <summary>Poses de Characters</summary>
        <div className="my-3 flex flex-wrap gap-2">
          {(['01', '02', '03', '04', '05', '06'] as const).map(frame => (
            <Characters key={frame} character="beni" frame={frame} width={58} label={`BENI, fase ${frame}`}/>
          ))}
        </div>
        <div className="my-3 flex flex-wrap gap-2">
          {(['01', '02', '03', '04', '05', '06', '07'] as const).map(frame => (
            <Characters key={frame} character="navi" frame={frame} width={58} label={`NAVI, fase ${frame}`}/>
          ))}
        </div>
      </details>
    </div>
  );
}
```

Ejemplo compilado en [examples/characters.tsx](../../src/examples/characters.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [characters.tsx](../../src/components/characters.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type CharacterFrame = '01' | '02' | '03' | '04' | '05' | '06' | '07';

export type CharactersProps = Omit<SVGProps<SVGSVGElement>, 'children' | 'viewBox'> & {
  /** Opt in to the source loop. Reduced motion keeps the selected pose. */
  playing?: boolean;
  /** The illustration is decorative when no label is provided. */
  label?: string;
} & (
  | { character: 'beni'; frame?: Exclude<CharacterFrame, '07'> }
  | { character: 'navi'; frame?: CharacterFrame }
);

interface Layer {
  id: string;
  d: string;
  transform: number[];
  rule: 'evenodd' | 'nonzero';
  opacity: number;
  token: string;
}

const characters = artwork.characters as Record<CharactersProps['character'], {
  frames: Partial<Record<CharacterFrame, Record<string, Layer>>>;
  order: string[];
}>;
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Characters: {
  character, frame = '01', playing = false, label, className,
  width = artwork.width, height, ...props
}: CharactersProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Anatomía vectorial fija de identidad. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [characters.contract.v1.0.0.md](../../../../specs/components/characters.contract.v1.0.0.md) · SHA-256 `1c77b3bf880ee220ddfc6d548c091b762c6937bbd7d78c62849b7bb7ff90e8f9`.
- [characters.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/characters.contextual-usage.amendment.v1.0.0.md) · SHA-256 `5298b1c21d707cccbc90f94b374fb01c768ef9ba095cd024e660eeea96acc787`.
- [contextual-use.identity-and-brand.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.identity-and-brand.amendment.v1.0.0.md) · SHA-256 `924c0931c7f691e1e2b62a0174ef08f31e59dd327aead21a7939fbe55a7240fb`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/characters.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
