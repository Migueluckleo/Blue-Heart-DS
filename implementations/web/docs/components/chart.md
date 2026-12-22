# Charts · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHART-001` · API local 0.1.0 · categoría visualización de datos.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chart.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Responder una pregunta sobre datos cuantitativos con forma, escala y contexto adecuados.

Elegir por intención: bar compara; bar-stacked explica composición/total; composed combina barra y línea con una unidad; line muestra tendencia; area magnitud acumulada; donut partes de un total; bar-horizontal ranking; empty ausencia de datos.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHART-001-USE-INTENT-01 | Comparar categorías o periodos | bar | La altura permite comparar magnitudes en una misma unidad y escala. |
| CHART-001-USE-INTENT-02 | Explicar partes y total entre categorías | bar-stacked | Cada barra muestra composición y suma real; no es automáticamente porcentaje. |
| CHART-001-USE-INTENT-03 | Comparar observación y referencia | composed | Barras/línea comparten unidad y un único eje según la familia. |
| CHART-001-USE-INTENT-04 | Mostrar evolución ordenada | line | La continuidad sigue el tiempo/orden y conserva huecos de datos. |
| CHART-001-USE-INTENT-05 | Mostrar magnitud acumulada | area | La superficie tiene sentido para una medida de ese tipo, no es decoración. |
| CHART-001-USE-INTENT-06 | Mostrar proporciones de un total | donut | Hasta cinco partes no negativas y total positivo. |
| CHART-001-USE-INTENT-07 | Ordenar una clasificación | bar-horizontal | Una serie explícita y nombres legibles para ranking. |
| CHART-001-USE-INTENT-08 | Explicar ausencia real | empty | No se inventan cifras; un error de consulta no prueba ausencia de movimientos. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHART-001-USE-PART-01 | Header | Título y periodo/unidad mediante subtitle o contexto. | No titular Ingresos sin aclarar de qué periodo o medida se habla. |
| CHART-001-USE-PART-02 | Plot | Representación elegida por la pregunta y datos. | No elegir la forma por variedad visual del dashboard. |
| CHART-001-USE-PART-03 | Series | ID, label y color estable; mark para composed. | No reasignar color según la posición visible tras filtrar. |
| CHART-001-USE-PART-04 | Rows / slices | Datos por categoría o partes de una dona. | No convertir null en cero ni tomar muestra como datos reales. |
| CHART-001-USE-PART-05 | Legend / helpers | Relacionan marca, nombre y serie; helpers conservan recetas propias. | No tratar una fila de leyenda como Chip de filtro automáticamente. |
| CHART-001-USE-PART-06 | Tooltip | Complementa la lectura de valores. | No hacerlo única vía para entender cifras con teclado o táctil. |
| CHART-001-USE-PART-07 | Tabla alternativa | Valores precisos y accesibles del conjunto. | No ocultarla para imitar una captura más limpia. |

### Variantes, tamaños, superficie e iconos

Ocho tipos y cinco helpers de leyenda/tooltip/barras. Sin tamaños small/medium/large públicos. Ancho Fill; alturas de muestra no son límites de producto. Dona admite hasta cinco categorías no negativas y total positivo; el host agrupa excedentes o usa tabla. Ranking usa una sola serie.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHART-001-USE-CONFIG-01 | bar | Comparar magnitudes equivalentes con orden que permita leer diferencias. | No usar para una parte del total si hace perder la relación necesaria. |
| CHART-001-USE-CONFIG-02 | bar-stacked | Comparar total y composición con una unidad común. | No interpretar alturas de segmentos como proporción si no se normalizó el dato. |
| CHART-001-USE-CONFIG-03 | composed | Comparar realizado y referencia en barra/línea con mark explícito y un solo eje/unidad. | No añadir un segundo eje para hacer coincidir tendencias. |
| CHART-001-USE-CONFIG-04 | line | Secuencia temporal/ordenada; conservar huecos de observaciones ausentes. | No conectar un hueco como si fuera un dato observado. |
| CHART-001-USE-CONFIG-05 | area | Magnitud acumulada cuya superficie aporta lectura. | No sumar de nuevo valores ya acumulados ni sugerir volumen por relleno decorativo. |
| CHART-001-USE-CONFIG-06 | donut | Dos a cinco partes útiles de total positivo; valores finitos no negativos. | No representar pérdidas negativas ni seis segmentos sin agregación. |
| CHART-001-USE-CONFIG-07 | bar-horizontal | Ranking de una serie; nombres largos mejor legibles en el eje de categorías. | No pasar varias series esperando una comparación de grupos que no implementa. |
| CHART-001-USE-CONFIG-08 | empty | Ausencia real del conjunto correspondiente al periodo/filtros. | No reemplazar un error, permiso faltante o petición pendiente por cero movimientos. |
| CHART-001-USE-CONFIG-09 | showLegend | La web la muestra con al menos dos series y el flag activo. | No confiar en una leyenda que no se dibuja para nombrar una serie única. |
| CHART-001-USE-CONFIG-10 | formatValue / formatAxis | Formato exacto y compacto respectivamente, coherentes con unidad. | No convertir monedas o magnitudes solo cambiando la etiqueta. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHART-001-USE-COPY-01 | Ingresos | Ingresos y egresos del semestre · MXN | Aclara medida, periodo y unidad. |
| CHART-001-USE-COPY-02 | Sin datos | No hay movimientos en el periodo seleccionado | Explica el conjunto realmente vacío y una salida útil. |
| CHART-001-USE-COPY-03 | Serie 1 / Serie 2 | Ingresos / Egresos, si son esas magnitudes | La etiqueta expresa semántica y el rol de color permanece estable. |
| CHART-001-USE-COPY-04 | $ con dato distinto | Unidad real y formato consistente | El default es-MX/MXN no convierte una métrica de unidades en dinero. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHART-001-USE-STATE-01 | Datos completos | Rows y series tienen IDs estables y unidades comparables. | El host conserva orden, filtros y procedencia. |
| CHART-001-USE-STATE-02 | Cero real | value=0 es una observación válida. | No omitirlo para suavizar una tendencia. |
| CHART-001-USE-STATE-03 | Dato faltante | null o ausencia conserva un hueco. | No convertirlo en cero para completar una línea. |
| CHART-001-USE-STATE-04 | Sin resultados | No hay movimientos reales para el alcance actual. | Usar empty con explicación de periodo/filtros. |
| CHART-001-USE-STATE-05 | Fallo de consulta | No se sabe si hay datos o no. | Mostrar error y recuperación desde el producto, sin inventar empty como resultado confirmado. |
| CHART-001-USE-STATE-06 | Actualización | El host cambia conjunto sin reasignar identidad/colores de series. | No reconstruir nombres desde posiciones mutables. |
| CHART-001-USE-STATE-07 | Interacción de lectura | Tooltip y tabla aportan precisión junto al gráfico. | No depender solo de puntero o color para una decisión. |

#### Comportamiento que ya ofrece la implementación

Datos y series con IDs estables. Cero se conserva; null o dato faltante es hueco, no cero inventado. Default monetario es es-MX/MXN; formatos no convierten unidades. Leyenda se muestra con dos o más series y showLegend=true. Filtros, orden, agregación y actualización son externos.

#### Teclado, foco y acceso

Título, periodo, unidad y resumen cuando ayudan. Tabla nativa para valores precisos, además de Tooltip y capa accesible de Recharts. No depender solo del color/puntero. Varias series tienen contraste sobre blanco inferior a 3:1; conservar etiquetas y alternativa tabular sin afirmar AA global.

### Patrones de producto

<a id="chart-001-pattern-01"></a>

#### CHART-001-PATTERN-01 · Comparar ingresos y egresos

**Cuándo usar.** El producto quiere comparar dos medidas financieras del mismo periodo.

**Antes de interactuar.** Definir unidad MXN, periodos equivalentes, IDs estables y roles income/expense, con título y tabla de datos reales.

**Interacción.** Elegir bar para comparación por periodo; cada serie conserva su identidad al filtrar y su valor exacto en tabla/Tooltip.

**Resultado.** La persona distingue magnitud y diferencia sin interpretar un color como aprobación o error.

**Error y recuperación.** Un mes no consultado conserva null/hueco; una falla no se rellena con cero y se explica desde el host.

**Teclado y foco.** La lectura exacta está disponible sin hover; el gráfico conserva su capa accesible y la tabla complementaria.

**Evita.** Cambiar la unidad solo con formatValue, ocultar cero o colorear la primera serie visible con un rol que antes pertenecía a otra.

<a id="chart-001-pattern-02"></a>

#### CHART-001-PATTERN-02 · Explicar distribución de gastos

**Cuándo usar.** La pregunta es qué partes integran un total de gastos del periodo.

**Antes de interactuar.** Comprobar valores no negativos, total positivo y hasta cinco categorías; decidir agregación Otros desde datos antes de renderizar.

**Interacción.** Usar donut con IDs, labels y colores estables que coinciden con leyenda/tabla.

**Resultado.** El total y las partes son verificables; la persona puede consultar valores exactos y entender qué agrupa Otros.

**Error y recuperación.** Con total cero, valores negativos o demasiadas partes, elegir una tabla/otra forma o agregar correctamente; no dibujar una dona inválida.

**Teclado y foco.** La tabla conserva todas las categorías relevantes y no depende de distinguir segmentos por color.

**Evita.** Ocultar una sexta categoría, sumar una deuda negativa en la dona o inventar una agregación automática del componente.

<a id="chart-001-pattern-03"></a>

#### CHART-001-PATTERN-03 · Tendencia y datos ausentes

**Cuándo usar.** La serie temporal tiene un mes sin observación.

**Antes de interactuar.** Elegir line, conservar orden cronológico y representar ausencia como null, no como cero.

**Interacción.** El gráfico deja un hueco y el contexto explica el periodo; formatAxis resume sin cambiar la precisión del dato.

**Resultado.** La persona puede distinguir caída real de ausencia de observación mediante tabla y explicación.

**Error y recuperación.** Si falla toda la consulta, presentar un estado del producto con reintento y no un empty que afirme cero movimientos.

**Teclado y foco.** Conservar título, resumen útil y acceso tabular; no anunciar cada animación como cambio de dato.

**Evita.** Unir puntos a través del hueco como observación o rellenar con promedios sin identificarlo como transformación.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHART-001-USE-LAYOUT-01 | Ancho Fill | El contenedor ofrece ancho útil para ejes, nombres y valores. | No escalar letras para que quepan ocho tarjetas en una fila. |
| CHART-001-USE-LAYOUT-02 | Altura | Las alturas de muestra no son límites de negocio; revisar lectura y proporción de plot. | No convertir 400 px de una variante en regla universal. |
| CHART-001-USE-LAYOUT-03 | Una unidad/eje | Conservar comparabilidad y significado de serie. | No añadir ejes privados o formatos contradictorios para aparentar correlación. |
| CHART-001-USE-LAYOUT-04 | Paleta | Roles 1-12, other, income y expense estables por identidad. | No reciclar color por posición al filtrar ni usarlo como estado de éxito/error. |
| CHART-001-USE-LAYOUT-05 | Contraste | La paleta mantiene limitaciones de fuente, incluidas series con contraste menor de 3:1 sobre blanco. | No declarar AA global; mantener nombres, leyenda y tabla sin repintar roles manualmente. |
| CHART-001-USE-LAYOUT-06 | Periodo y orden | Filtros, ranking y agregación pertenecen al host. | No afirmar que el componente ordena o agrupa automáticamente. |
| CHART-001-USE-LAYOUT-07 | Ocho tipos y cinco helpers | Resolver la familia real y sus auxiliares de leyenda/tooltip/barras. | No promover cada helper a una nueva variante ni aplicar small/medium/large públicos inexistentes. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Pregunta, datos fiables, unidades, periodos comparables, escala única, orden, agregación, formato y estado sin datos.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Requerida en su caso: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `color` | Requerida en su caso: `ChartColor` | Rol estable de serie 1-12, other, income o expense; no un estado de error o éxito. |
| `mark` | Opcional: `'bar' \| 'line'` | bar o line para cada serie en composed, dentro de un único eje/unidad. |
| `values` | Requerida en su caso: `Record<string, number \| null>` | Valores por ID de serie; cero es real y null conserva un hueco. |
| `value` | Requerida en su caso: `number` | Magnitud numérica de una parte de dona: finita, no negativa y con total positivo. |
| `title` | Requerida en su caso: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `subtitle` | Opcional: `string` | Contexto breve del título, como periodo o unidad; no sustituye etiquetas de serie o valores. |
| `summary` | Opcional: `string` | Resumen accesible del periodo/medida/pregunta, sin sustituir la tabla de datos. |
| `type` | Opcional: `ChartType` | Variante oficial por intención y configuración descritas arriba; no inventar combinaciones por similitud. |
| `rows` | Opcional: `readonly ChartRow[]` | Categorías con id/label y values por ID de serie; null conserva huecos. |
| `series` | Opcional: `readonly ChartSeries[]` | IDs estables, label, color y mark en composed; no reasignar identidad al filtrar. |
| `slices` | Opcional: `readonly ChartSlice[]` | Categorías de dona: ID, label, value no negativo y color; hasta cinco, total >0. |
| `showSubtitle` | Opcional: `boolean` | Muestra el contexto de periodo/unidad cuando existe; no cambiar el dato al ocultarlo. |
| `showLegend` | Opcional: `boolean` | Muestra leyenda cuando hay al menos dos series/categorías y la gráfica no está vacía. |
| `emptyTitle` | Opcional: `string` | Explica la ausencia de datos sin inventar resultados. |
| `emptyDescription` | Opcional: `string` | Orienta a revisar periodo/filtros desde el host, sin prometer acciones automáticas. |
| `formatValue` | Opcional: `(value: number) => string` | Formato de valores y tooltip/tabla; no cambia la unidad o dato recibido. |
| `formatAxis` | Opcional: `(value: number) => string` | Formato compacto de ejes; mantener coherencia con la unidad del valor exacto. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **60 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `chart/border/axis-width` | Geometría y separación de receta. |
| `chart/border/grid-width` | Geometría y separación de receta. |
| `chart/border/line-width` | Geometría y separación de receta. |
| `chart/border/marker-ring-width` | Geometría y separación de receta. |
| `chart/border/tooltip-width` | Geometría y separación de receta. |
| `chart/color/bg/surface` | Roles de contenido/estado/superficie. |
| `chart/color/effect/shadow` | Roles de contenido/estado/superficie. |
| `chart/color/expense` | Roles de contenido/estado/superficie. |
| `chart/color/income` | Roles de contenido/estado/superficie. |
| `chart/color/series/1` | Roles de contenido/estado/superficie. |
| `chart/color/series/10` | Roles de contenido/estado/superficie. |
| `chart/color/series/11` | Roles de contenido/estado/superficie. |
| `chart/color/series/12` | Roles de contenido/estado/superficie. |
| `chart/color/series/2` | Roles de contenido/estado/superficie. |
| `chart/color/series/3` | Roles de contenido/estado/superficie. |
| `chart/color/series/4` | Roles de contenido/estado/superficie. |
| `chart/color/series/5` | Roles de contenido/estado/superficie. |
| `chart/color/series/6` | Roles de contenido/estado/superficie. |
| `chart/color/series/7` | Roles de contenido/estado/superficie. |
| `chart/color/series/8` | Roles de contenido/estado/superficie. |
| `chart/color/series/9` | Roles de contenido/estado/superficie. |
| `chart/color/series/other` | Roles de contenido/estado/superficie. |
| `chart/color/stroke/axis` | Roles de contenido/estado/superficie. |
| `chart/color/stroke/gap` | Roles de contenido/estado/superficie. |
| `chart/color/stroke/grid` | Roles de contenido/estado/superficie. |
| `chart/color/text/empty` | Roles de contenido/estado/superficie. |
| `chart/color/text/legend` | Roles de contenido/estado/superficie. |
| `chart/color/text/subtitle` | Roles de contenido/estado/superficie. |
| `chart/color/text/tick` | Roles de contenido/estado/superficie. |
| `chart/color/text/title` | Roles de contenido/estado/superficie. |
| `chart/color/text/value` | Roles de contenido/estado/superficie. |
| `chart/color/tooltip/bg` | Roles de contenido/estado/superficie. |
| `chart/color/tooltip/stroke` | Roles de contenido/estado/superficie. |
| `chart/color/tooltip/text-label` | Roles de contenido/estado/superficie. |
| `chart/color/tooltip/text-value` | Roles de contenido/estado/superficie. |
| `chart/font/family` | Escala y tipografía de receta. |
| `chart/font/line-height-body` | Escala y tipografía de receta. |
| `chart/font/line-height-tick` | Escala y tipografía de receta. |
| `chart/font/line-height-title` | Escala y tipografía de receta. |
| `chart/font/regular` | Escala y tipografía de receta. |
| `chart/font/semibold` | Escala y tipografía de receta. |
| `chart/font/size-body` | Escala y tipografía de receta. |
| `chart/font/size-tick` | Escala y tipografía de receta. |
| `chart/font/size-title` | Escala y tipografía de receta. |
| `chart/font/tracking` | Escala y tipografía de receta. |
| `chart/radius/bar` | Geometría y separación de receta. |
| `chart/radius/container` | Geometría y separación de receta. |
| `chart/radius/swatch` | Geometría y separación de receta. |
| `chart/size/marker` | Geometría y separación de receta. |
| `chart/size/shadow-blur` | Geometría y separación de receta. |
| `chart/size/shadow-offset-y` | Geometría y separación de receta. |
| `chart/size/shadow-spread` | Geometría y separación de receta. |
| `chart/size/swatch` | Geometría y separación de receta. |
| `chart/spacing/bar-gap` | Geometría y separación de receta. |
| `chart/spacing/lg` | Geometría y separación de receta. |
| `chart/spacing/md` | Geometría y separación de receta. |
| `chart/spacing/none` | Geometría y separación de receta. |
| `chart/spacing/sm` | Geometría y separación de receta. |
| `chart/spacing/xl` | Geometría y separación de receta. |
| `chart/spacing/xs` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **CHART-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: app-shell, section-header, table, tooltip.

## Uso sin backend

Ocho variantes con Recharts 3.11.1, paleta de series persistente, tooltip y tabla de datos. Datos ficticios, MXN y formato es-MX.

```tsx
'use client';

import { Chart, type ChartColor, type ChartRow, type ChartSeries, type ChartSlice } from '@/index';

export function ChartExample() {
  const income: ChartSeries = { id: 'income', label: 'Ingresos', color: 'income' };
  const expense: ChartSeries = { id: 'expense', label: 'Egresos', color: 'expense' };
  const actual: ChartSeries = { id: 'expense', label: 'Egresos reales', color: '1' };
  const rank: ChartSeries = { id: 'income', label: 'Ingresos', color: '1' };
  const budget: ChartSeries = { id: 'budget', label: 'Presupuesto', color: '2', mark: 'line' };
  const years: ChartSeries[] = [
    { id: 'current', label: '2026', color: '1' }, { id: 'previous', label: '2025', color: '2' },
  ];
  const categories: ChartSeries[] = [
    { id: 'people', label: 'Nómina', color: '1' }, { id: 'rent', label: 'Renta', color: '2' },
    { id: 'service', label: 'Servicios', color: '3' },
  ];
  const balance: ChartSeries = { id: 'balance', label: 'Saldo', color: '1' };
  const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun'];
  const rows: ChartRow[] = months.map((label, i) => ({
    id: label, label, values: {
      income: [482350, 535400, 472230, 610500, 625200, 702840][i],
      expense: [380800, 411250, 398450, 487800, 452600, 543450][i],
      budget: [420000, 420000, 420000, 445000, 445000, 445000][i], previous: [420000, 448250, 452146, 510460, 491400, 520000][i],
      current: [482500, 528000, 577000, null, 654400, 688200][i],
      people: [230000, 245000, 250000, 242500, 247000, 251000][i],
      rent: [105000, 109000, 109000, 110000, 110000, 113000][i],
      service: [77000, 79000, 90500, 91000, 98000, 85000][i],
      balance: [345000, 425000, 404000, 488000, 510000, 520000][i],
    },
  }));
  const names = ['Comercializadora del Norte', 'Grupo Ferretero Azteca', 'Servicios Contables Rivera',
    'Distribuidora Bajío', 'Alimentos La Huerta'];
  const ranks: ChartRow[] = names.map((label, i) => ({
    id: String(i + 1), label, values: { income: [384500, 312750, 256300, 198400, 142900][i] },
  }));
  const slices: ChartSlice[] = ['Nómina', 'Renta', 'Servicios', 'Impuestos', 'Otros'].map((label, i) => ({
    id: label, label, value: [250000, 90000, 85000, 60000, 35000][i],
    color: (['1', '2', '3', '4', 'other'] satisfies ChartColor[])[i],
  }));
  const subtitle = 'Enero–junio de 2026 · MXN · Datos ficticios';
  return (
    <div className="bh-chart-demo-grid">
      <Chart type="bar" title="Ingresos y egresos" {...{ subtitle, rows }} series={[income, expense]}
        summary="Comparativo mensual de ingresos y egresos de enero a junio de 2026."/>
      <Chart type="bar-stacked" title="Composición de gastos" {...{ subtitle, rows }} series={categories}/>
      <Chart type="composed" title="Egresos y presupuesto" {...{ subtitle, rows }} series={[actual, budget]}/>
      <Chart type="line" title="Comparativo anual" {...{ subtitle, rows }} series={years}/>
      <Chart type="area" title="Saldo acumulado" {...{ subtitle, rows }} series={[balance]}/>
      <Chart type="donut" title="Distribución de gastos" subtitle="Junio de 2026 · MXN" slices={slices}/>
      <Chart type="bar-horizontal" title="Ingresos por cliente" {...{ subtitle }} rows={ranks} series={[rank]}/>
      <Chart type="empty" title="Movimientos del periodo" subtitle={subtitle}/>
    </div>
  );
}
```

Ejemplo compilado en [examples/chart.tsx](../../src/examples/chart.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [chart.tsx](../../src/components/chart.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type ChartType = 'bar' | 'bar-stacked' | 'composed' | 'line' | 'area' | 'donut' | 'bar-horizontal' | 'empty';

export type ChartColor = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'other' | 'income' | 'expense';

export interface ChartSeries {
  /** Stable key in row.values, independent of order or filtering. */
  id: string;
  label: string;
  color: ChartColor;
  /** Required to draw a series as a line in a composed chart. */
  mark?: 'bar' | 'line';
}

export interface ChartRow {
  id: string;
  label: string;
  values: Record<string, number | null>;
}

export interface ChartSlice {
  id: string;
  label: string;
  value: number;
  color: ChartColor;
}

export interface ChartProps {
  title: string;
  subtitle?: string;
  /** Accessible summary of the period, measure or comparison. */
  summary?: string;
  type?: ChartType;
  rows?: readonly ChartRow[];
  series?: readonly ChartSeries[];
  slices?: readonly ChartSlice[];
  showSubtitle?: boolean;
  showLegend?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  formatValue?: (value: number) => string;
  formatAxis?: (value: number) => string;
}

const exact = new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', minimumFractionDigits: 2, maximumFractionDigits: 2,
});
const compactCurrency = new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', maximumFractionDigits: 1,
});
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Chart: {
  title, subtitle, summary, type = 'bar', rows = [], series = [], slices = [],
  showSubtitle = true, showLegend = true,
  emptyTitle = 'Sin movimientos en este periodo',
  emptyDescription = 'Cambia el rango de fechas o los filtros para ver datos.',
  formatValue = exact.format, formatAxis = compactAxis,
}: ChartProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Anatomía fija. El anfitrión aporta las colecciones tipadas de categorías, series y valores. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [chart.contract.v1.0.0.md](../../../../specs/components/chart.contract.v1.0.0.md) · SHA-256 `d9ed335d89830c40153fa93b8f3a042df7205751d7b096a42a1ee1de8cb505bb`.
- [chart.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/chart.contextual-usage.amendment.v1.0.0.md) · SHA-256 `988ceba35c38e1db124f83098aa6b6f7c75fbf9611c22fa058d14a982be0d368`.
- [contextual-use.data-visualization.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.data-visualization.amendment.v1.0.0.md) · SHA-256 `6d938c5eaf02a66ef6da508a3ecaafbc1bc0e6fca8a1a053e1125b636a893f5f`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/chart.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
