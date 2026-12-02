'use client';

import { Chart, type ChartColor, type ChartRow, type ChartSeries, type ChartSlice } from '../index';

// example: chart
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
