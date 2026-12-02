# Charts · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `CHART-001` · API local 0.1.0 · categoría visualización de datos.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/chart.contract.v1.0.0.md#guía-semántica-normativa).

Usa la forma que responda a la pregunta del usuario. Una barra grouped compara, una pila explica un total, una línea muestra evolución, un área expresa magnitud acumulada y una dona representa partes de un total. Para un ranking prioriza nombres y valores visibles. En barras y áreas parte de cero cuando la unidad permite esa base. En series financieras identifica el nombre y signo. [Tipos de Recharts](https://recharts.github.io/en-US/api/).

| Situación | Haz | Evita |
|---|---|---|
| Comparación del mismo indicador | Comparte escala y orden. | Un segundo eje Y. |
| Categorías cambiantes | Conserva el color por identidad. | Reasignar colores cuando se filtra. |
| Sin movimientos | Explica qué periodo o filtro se puede cambiar. | Dibujar datos inexistentes. |
| Lectura precisa | Ofrece serie, valor y tabla alternativa. | Depender exclusivamente del color o del puntero. |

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

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/chart.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
