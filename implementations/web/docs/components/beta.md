# Beta · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `BETA-001` · API local 0.1.0 · categoría estado.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/beta.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Identificar una función o módulo que está en etapa beta, sin añadir interacción propia.

Usar junto al módulo o destino beta. Badge indica estados o atributos de un registro. El indicador de release de Header y la etapa de una función tienen alcances diferentes.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| BETA-001-USE-INTENT-01 | Señalar una función en etapa beta | Beta | Describe madurez del módulo, sin interacción propia. |
| BETA-001-USE-INTENT-02 | Estado de un registro | Badge | Pendiente, aprobado o cancelado describen una entidad, no la etapa del software. |
| BETA-001-USE-INTENT-03 | Novedades no leídas | Dot | Es una señal de novedades con política de lectura propia. |
| BETA-001-USE-INTENT-04 | Permiso o restricción de acceso | Mensaje y control de disponibilidad del producto | El color Beta no concede ni deniega acceso. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| BETA-001-USE-PART-01 | Contenedor | Superficie light u on-color según el fondo inmediato. | No seleccionar el modo por severidad. |
| BETA-001-USE-PART-02 | Label | Beta o edición acotada en tamaños que lo permiten. | No transformar el indicador en botón. |
| BETA-001-USE-PART-03 | Flask Fill / icono | Identifica la etapa según la receta. | No confundirlo con una herramienta ejecutable. |
| BETA-001-USE-PART-04 | Compact | Solo icono, decorativo en el contexto que anuncia Nombre · Beta. | No dejar que sea la única información de etapa para asistencia. |
| BETA-001-USE-PART-05 | Vínculo con módulo | El host coloca la señal junto al destino afectado. | No declarar toda la aplicación beta por un solo módulo. |

### Variantes, tamaños, superficie e iconos

Ocho variantes: light/on-color por small/medium/large/compact. Altos 20/24/32/20 px. Small y medium permiten Label e icono opcional; large conserva Beta y Flask Fill; compact mantiene solo el icono visible e intercambiable. No es una severidad. Small acompaña el nombre del módulo; medium convive con una fila más alta; large destaca la etapa en un contexto que lo requiere; compact identifica la etapa en el riel sin duplicar texto visible.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| BETA-001-USE-CONFIG-01 | small · 20 px | Acompaña al nombre de un módulo con discreción; Label/icono editables según receta. | No reducirlo por debajo de su anatomía oficial. |
| BETA-001-USE-CONFIG-02 | medium · 24 px | Fila de mayor altura o contexto que requiere algo más de presencia. | No equipararlo a prioridad intermedia. |
| BETA-001-USE-CONFIG-03 | large · 32 px | Señal destacada cuando el contexto necesita esa escala; Beta y Flask permanecen fijos. | No esperar que label/showIcon modifiquen esa variante. |
| BETA-001-USE-CONFIG-04 | compact · 20 px | Riel o destino colapsado; icono siempre visible y sin texto dibujado. | No añadir otro botón encima del icono. |
| BETA-001-USE-CONFIG-05 | surface=light | Sobre una superficie clara. | No usar su color como estado de advertencia. |
| BETA-001-USE-CONFIG-06 | surface=on-color | Sobre fila activa o fondo de la composición que lo prescribe. | No usar on-color sobre blanco por preferencia visual. |
| BETA-001-USE-CONFIG-07 | showIcon / icon | Edición solo en small/medium; large conserva Flask y compact conserva icono. | No asumir que todas las props tienen el mismo efecto en todos los tamaños. |
| BETA-001-USE-CONFIG-08 | Cuatro temas | Contable/Servicios conservan morado; Administrativo/Personas azul, según receta. | No usar el color de marca genérico para repintar Beta. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| BETA-001-USE-COPY-01 | Nuevo | Beta | No confunde novedad con etapa del módulo. |
| BETA-001-USE-COPY-02 | Flask sin contexto | Nombre del módulo · Beta | La etapa sigue disponible con un destino colapsado. |
| BETA-001-USE-COPY-03 | Aprobado en Beta | Aprobado en un Badge del registro | Separa estado de datos y madurez de la función. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| BETA-001-USE-STATE-01 | Presente | El módulo está realmente en etapa beta. | Mantener el indicador y una explicación de alcance cuando el producto la necesita. |
| BETA-001-USE-STATE-02 | No corresponde | La función no es beta o dejó de serlo. | Retirar señal desde datos de producto, no por interacción momentánea. |
| BETA-001-USE-STATE-03 | Navegación activa | La fila puede usar on-color para conservar lectura. | Beta no cambia la selección del destino. |
| BETA-001-USE-STATE-04 | Colapsado | Compact conserva contexto accesible Nombre · Beta. | No anunciar Flask como acción adicional. |
| BETA-001-USE-STATE-05 | Hover / foco del anfitrión | Pertenecen al enlace o control de navegación. | Beta no toma foco ni añade estados propios. |
| BETA-001-USE-STATE-06 | Cambio de etiqueta | Solo donde la variante admite edición. | Conservar significado de etapa, sin convertirlo en estado de proceso. |

#### Comportamiento que ya ofrece la implementación

Default small/light, label Beta y showIcon=true. Surface light sobre claro; on-color sobre una fila activa o el indicador compacto de Sidebar. Contable/Servicios usan morado y Administrativo/Personas azul según su receta, no el color de marca genérico.

#### Teclado, foco y acceso

No toma foco. Compact es decorativo y requiere que el destino anuncie Nombre · Beta mediante el contexto/Tooltip apropiado. La etapa debe seguir disponible sin depender del gradiente o del icono.

### Patrones de producto

<a id="beta-001-pattern-01"></a>

#### BETA-001-PATTERN-01 · Destino beta en Sidebar

**Cuándo usar.** Una función nueva de la plataforma aún está en etapa beta.

**Antes de interactuar.** Identificar el módulo afectado y configurar showBeta explícitamente cuando la combinación no lo muestra por defecto.

**Interacción.** En expandido, mantener nombre y señal juntos; en colapsado, usar compact según la receta y contexto accesible.

**Resultado.** Navegar al módulo no elimina Beta ni transforma la señal en seleccionada; la ruta se gestiona con Menu Item.

**Error y recuperación.** Una limitación o permiso del módulo necesita explicación propia, no se deduce del indicador.

**Teclado y foco.** El foco corresponde al destino; Beta no introduce otra parada ni un control superpuesto.

**Evita.** Usar Badge warning para la etapa, llamar nuevo a cualquier módulo beta o marcar todas las rutas activas como beta.

<a id="beta-001-pattern-02"></a>

#### BETA-001-PATTERN-02 · Indicador sobre una fila activa

**Cuándo usar.** La misma función aparece sobre un fondo de color de navegación.

**Antes de interactuar.** Resolver on-color por superficie inmediata y mantener el tema del producto, sin modificar los colores de Beta.

**Interacción.** Conservar texto o icono según tamaño; si es large, no aplicar ediciones que la variante ignora.

**Resultado.** La etapa se entiende en claro y en color sin cambiar el significado de la fila seleccionada.

**Error y recuperación.** Si falta contexto accesible en compacto, añadir Nombre · Beta desde el anfitrión; no crear Tooltip obligatorio como única fuente de información.

**Teclado y foco.** La señal permanece decorativa; teclado sigue el control real.

**Evita.** Usar on-color como prioridad, repintar Beta con brand o interpretar el click del destino como aceptación de riesgos.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| BETA-001-USE-LAYOUT-01 | Tamaño y superficie | Son decisiones independientes: espacio disponible y fondo inmediato. | No elevar severidad cambiando tamaño y color. |
| BETA-001-USE-LAYOUT-02 | Nombre del módulo | La señal debe asociarse inequívocamente a la función afectada. | No dejarla flotando entre dos destinos. |
| BETA-001-USE-LAYOUT-03 | Compacto | El contexto del anfitrión conserva el significado no dibujado. | No fabricar un tamaño mínimo nuevo ocultando texto de small. |
| BETA-001-USE-LAYOUT-04 | Arte y roles | Mantener la composición oficial y sus límites de edición. | No aplicar overrides para simular una combinación inexistente. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Qué módulos son beta y cómo se explica su alcance al usuario; el indicador no crea permisos, aviso legal o aceptación.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `size` | Opcional: `'small' \| 'medium' \| 'large' \| 'compact'` | Elegir uno de los tamaños oficiales por espacio y jerarquía del anfitrión; respetar recetas específicas. |
| `surface` | Opcional: `'light' \| 'on-color'` | light sobre claro y on-color sobre color; no es tema global oscuro/claro. |
| `label` | Opcional: `string` | Editable en small/medium; large conserva Beta y compact no muestra texto. |
| `icon` | Opcional: `Icon` | Swap oficial en variantes editables; large conserva Flask Fill. |
| `showIcon` | Opcional: `boolean` | Opcional en small/medium; large y compact conservan el icono. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **25 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `beta/color/bg/end` | Roles de contenido/estado/superficie. |
| `beta/color/bg/on-color` | Roles de contenido/estado/superficie. |
| `beta/color/bg/start` | Roles de contenido/estado/superficie. |
| `beta/color/text/default` | Roles de contenido/estado/superficie. |
| `beta/color/text/on-color` | Roles de contenido/estado/superficie. |
| `beta/font/family` | Escala y tipografía de receta. |
| `beta/font/label-style` | Escala y tipografía de receta. |
| `beta/font/letter-spacing` | Escala y tipografía de receta. |
| `beta/font/line-height-large` | Escala y tipografía de receta. |
| `beta/font/line-height-medium` | Escala y tipografía de receta. |
| `beta/font/line-height-small` | Escala y tipografía de receta. |
| `beta/font/size-large` | Escala y tipografía de receta. |
| `beta/font/size-medium` | Escala y tipografía de receta. |
| `beta/font/size-small` | Escala y tipografía de receta. |
| `beta/radius/container` | Geometría y separación de receta. |
| `beta/size/compact` | Geometría y separación de receta. |
| `beta/size/height-large` | Geometría y separación de receta. |
| `beta/size/height-medium` | Geometría y separación de receta. |
| `beta/size/height-small` | Geometría y separación de receta. |
| `beta/size/icon-regular` | Geometría y separación de receta. |
| `beta/size/icon-small` | Geometría y separación de receta. |
| `beta/spacing/compact` | Geometría y separación de receta. |
| `beta/spacing/inline` | Geometría y separación de receta. |
| `beta/spacing/large` | Geometría y separación de receta. |
| `beta/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **BETA-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: menu-item, sidebar, header.

## Uso sin backend

Indicador no interactivo. Usa Claro en fondos claros y Sobre color en filas activas. Compacto en el riel con Tooltip Nombre · Beta.

```tsx
import { Beta } from '../components/beta';

const sizes = ['small', 'medium', 'large', 'compact'] as const;
const surfaces = ['light', 'on-color'] as const;

export function BetaExample() {
  return <div className="my-4 flex flex-col items-start gap-4">
    {surfaces.map(surface => <div key={surface} className="flex items-center gap-4 rounded-lg p-4"
      style={{backgroundColor:surface === 'on-color' ? 'var(--body-color-bg-brand)' : 'var(--body-color-bg-primary)'}}>
      {sizes.map(size => <Beta key={size} size={size} surface={surface}/>)}
    </div>)}
  </div>;
}
```

Ejemplo compilado en [examples/beta.tsx](../../src/examples/beta.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [beta.tsx](../../src/components/beta.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface BetaProps {
  size?: 'small' | 'medium' | 'large' | 'compact';
  surface?: 'light' | 'on-color';
  label?: string;
  icon?: Icon;
  showIcon?: boolean;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Beta: { size = 'small', surface = 'light', label = 'Beta', icon = FlaskIcon, showIcon = true }: BetaProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Texto y swap acotados. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [beta.contract.v1.0.0.md](../../../../specs/components/beta.contract.v1.0.0.md) · SHA-256 `6597e0b5dd052fe0c9dca2a433d6efcb892706abe5644bf8089f4499c58254b7`.
- [beta.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/beta.contextual-usage.amendment.v1.0.0.md) · SHA-256 `345f9a349e9263830631e1d4ec7b7e88d76bda38ea94cdbc655a1e041841d56e`.
- [contextual-use.identity-and-brand.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.identity-and-brand.amendment.v1.0.0.md) · SHA-256 `924c0931c7f691e1e2b62a0174ef08f31e59dd327aead21a7939fbe55a7240fb`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/beta-sidebar.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
