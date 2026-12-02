'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ComposedChart, Line, LineChart,
  Pie, PieChart, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis, LabelList,
  type BarShapeProps, type RectRadius, type TooltipContentProps, type TooltipValueType,
} from 'recharts';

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
function compactAxis(value: number) {
  const amount = Math.abs(value);
  if (amount >= 1e9) return `${compactCurrency.format(value / 1e9)} mil M`;
  if (amount >= 1e6) return `${compactCurrency.format(value / 1e6)} M`;
  if (amount >= 1e3) return `${compactCurrency.format(value / 1e3)} mil`;
  return compactCurrency.format(value);
}
const geometryTokens = {
  barRadius: '--chart-radius-bar',
  barGap: '--chart-spacing-bar-gap',
  lineWidth: '--chart-border-line-width',
  gridWidth: '--chart-border-grid-width',
  axisWidth: '--chart-border-axis-width',
  ringWidth: '--chart-border-marker-ring-width',
  marker: '--chart-size-marker',
  tooltipOffset: '--chart-spacing-sm',
};
const colorVar = (color: ChartColor) => color === 'income' || color === 'expense'
  ? `var(--chart-color-${color})` : `var(--chart-color-series-${color})`;
const isValue = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);
type ChartGeometry = Record<keyof typeof geometryTokens, number>;

function ChartTooltip({ active, payload, label, formatValue }: TooltipContentProps<TooltipValueType, string | number> & {
  formatValue: (value: number) => string;
}) {
  const items = (payload ?? []).filter(item => isValue(item.value));
  if (!active || !items.length) return null;
  return (
    <div className="bh-chart-tooltip" role="status">
      {label != null && <div>{label}</div>}
      <ul>
        {items.map((item, index) => (
          <li key={`${item.dataKey ?? item.name}-${index}`}>
            <span className="bh-chart-marker" style={{ backgroundColor: item.payload?.fill ?? item.color }} aria-hidden="true"/>
            <span>{item.name}</span>
            <strong>{formatValue(item.value as number)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ChartDataTable({ title, rows, series, slices, formatValue }: {
  title: string;
  rows: readonly ChartRow[];
  series: readonly ChartSeries[];
  slices: readonly ChartSlice[];
  formatValue: (value: number) => string;
}) {
  return (
    <details className="bh-chart-data">
      <summary>Ver tabla de datos</summary>
      <div className="bh-chart-data-viewport" tabIndex={0} role="region" aria-label={`Datos de ${title}`}>
        <table aria-label={title}>
          <thead><tr><th scope="col">Categoría</th>
            {slices.length ? <th scope="col">Valor</th> : series.map(item => <th scope="col" key={item.id}>{item.label}</th>)}
          </tr></thead>
          <tbody>
            {slices.length ? slices.map(slice => <tr key={slice.id}><th scope="row">{slice.label}</th>
              <td>{formatValue(slice.value)}</td></tr>) : rows.map(row => (
              <tr key={row.id}><th scope="row">{row.label}</th>
                {series.map(item => {
                  const value = row.values[item.id];
                  return <td key={item.id}>{isValue(value) ? formatValue(value) : '—'}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export function Chart({
  title, subtitle, summary, type = 'bar', rows = [], series = [], slices = [],
  showSubtitle = true, showLegend = true,
  emptyTitle = 'Sin movimientos en este periodo',
  emptyDescription = 'Cambia el rango de fechas o los filtros para ver datos.',
  formatValue = exact.format, formatAxis = compactAxis,
}: ChartProps) {
  const titleId = useId();
  const descriptionId = useId();
  const root = useRef<HTMLElement>(null);
  const [geometry, setGeometry] = useState<ChartGeometry>();
  const [plotWidth, setPlotWidth] = useState(320);
  useEffect(() => {
    if (!root.current) return;
    const styles = getComputedStyle(root.current);
    const entries = Object.entries(geometryTokens).map(([key, token]) => [
      key, Number.parseFloat(styles.getPropertyValue(token)),
    ] as const);
    if (entries.every(([, value]) => Number.isFinite(value))) {
      setGeometry(Object.fromEntries(entries) as ChartGeometry);
    }
  }, []);

  const donut = type === 'donut';
  const horizontal = type === 'bar-horizontal';
  const rankedSeries = horizontal ? series.slice(0, 1) : series;
  const hasCartesianData = rows.some(row => rankedSeries.some(item => isValue(row.values[item.id])));
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const invalidDonut = slices.length > 5 || slices.some(slice => !isValue(slice.value) || slice.value < 0);
  const empty = type === 'empty' || (donut ? invalidDonut || total <= 0 : !hasCartesianData);
  const labeledSeries = donut ? slices : rankedSeries;
  const legend = showLegend && !empty && labeledSeries.length >= 2;
  const legendNode = legend && (
    <ul className="bh-chart-legend" aria-label="Series">
      {labeledSeries.map(item => (
        <li key={item.id}>
          <span className="bh-chart-marker" data-marker={type === 'line' || ('mark' in item && item.mark === 'line') ? 'line' : 'square'}
            style={{ backgroundColor: colorVar(item.color) }} aria-hidden="true"/>
          {item.label}
        </li>
      ))}
    </ul>
  );

  const Cartesian = type === 'line' ? LineChart : type === 'area' ? AreaChart : type === 'composed' ? ComposedChart : BarChart;
  const keys = rankedSeries.map((_, index) => `v${index}`);
  const points = rows.map(row => ({
    label: row.label,
    ...Object.fromEntries(rankedSeries.map((item, index) => {
      const value = row.values[item.id];
      return [keys[index], isValue(value) ? value : null];
    })),
  }));
  const sectors = slices.map(slice => ({ ...slice, fill: colorVar(slice.color) }));
  const plotStyle = horizontal ? { '--bh-chart-rank-rows': rows.length } as CSSProperties : undefined;
  const tick = { fill: 'var(--chart-color-text-tick)', fontSize: 'calc(var(--chart-font-size-tick) * 1px)' };
  const rankAxisWidth = Math.min(176, Math.floor(plotWidth * 0.42));
  const rankLabelWidth = plotWidth < 350 ? 62 : 88;
  const tooltip = geometry && <Tooltip offset={geometry.tooltipOffset} isAnimationActive={false}
    cursor={false} content={props => <ChartTooltip {...props} formatValue={formatValue}/>}/>;

  function barShape(g: ChartGeometry, index: number) {
    return ({ x, y, width, height, fill, payload }: BarShapeProps) => {
      const value: number | null = payload?.[keys[index]] ?? null;
      if (!isValue(value) || value === 0) return null;
      const covered = type === 'bar-stacked' && keys.slice(index + 1).some(key => {
        const next = payload?.[key];
        return isValue(next) && Math.sign(next) === Math.sign(value);
      });
      const r = covered ? 0 : g.barRadius;
      const radius: RectRadius = horizontal ? [0, r, r, 0] : [r, r, 0, 0];
      // Recharts uses a signed rectangle for negative values. The same radii follow its data end.
      return <Rectangle {...{ x, y, width, height, fill, radius }}/>;
    };
  }

  return (
    <figure ref={root} className="bh-chart" data-blueheart="chart" data-type={empty ? 'empty' : type}
      aria-labelledby={titleId} aria-describedby={summary ? descriptionId : undefined}>
      <figcaption className="bh-chart-header">
        <span className="bh-chart-title" id={titleId}>{title}</span>
        {showSubtitle && subtitle && <span className="bh-chart-subtitle">{subtitle}</span>}
        {summary && <span className="bh-chart-summary" id={descriptionId}>{summary}</span>}
      </figcaption>
      {!donut && legendNode}
      {empty ? <div className="bh-chart-empty" role="status">
        <strong>{invalidDonut ? 'La distribución requiere hasta cinco categorías con valores no negativos.' : emptyTitle}</strong>
        {!invalidDonut && <span>{emptyDescription}</span>}
      </div> : <div className={donut ? 'bh-chart-donut' : undefined}>
        <div className="bh-chart-plot" style={plotStyle}>
          {geometry && <ResponsiveContainer width="100%" height="100%" minWidth={0} onResize={horizontal ? setPlotWidth : undefined} initialDimension={{ width: 320, height: donut ? 200 : 256 }}>
            {donut ? <PieChart accessibilityLayer aria-label={summary ?? title}>
              <Pie data={sectors} dataKey="value" nameKey="label" innerRadius="57.6%" outerRadius="90%"
                startAngle={90} endAngle={-270} stroke="var(--chart-color-stroke-gap)" strokeWidth={geometry.gridWidth}
                isAnimationActive={false}/>
              {tooltip}
            </PieChart> : <Cartesian layout={horizontal ? 'vertical' : 'horizontal'} accessibilityLayer
              aria-label={summary ?? title} data={points} barGap={geometry.barGap}
              stackOffset={type === 'bar-stacked' ? 'sign' : 'none'}
              margin={{ top: horizontal ? 0 : 8, right: horizontal ? rankLabelWidth : 12, bottom: 0, left: 0 }}>
              {!horizontal && <CartesianGrid vertical={false} stroke="var(--chart-color-stroke-grid)" strokeWidth={geometry.gridWidth}/>}
              <XAxis type={horizontal ? 'number' : 'category'} dataKey={horizontal ? undefined : 'label'} hide={horizontal}
                tick={tick} tickLine={false} minTickGap={8}
                axisLine={{ stroke: 'var(--chart-color-stroke-axis)', strokeWidth: geometry.axisWidth }}/>
              <YAxis type={horizontal ? 'category' : 'number'} dataKey={horizontal ? 'label' : undefined}
                width={horizontal ? rankAxisWidth : 64}
                tick={horizontal ? ({ y, payload }) => (
                  <foreignObject x={0} y={Number(y) - 8} width={rankAxisWidth - 8} height={16}>
                    <span className="bh-chart-rank-label" title={payload.value}>{payload.value}</span>
                  </foreignObject>
                ) : tick} tickLine={false} axisLine={false}
                tickFormatter={horizontal ? undefined : formatAxis} tickCount={5}/>
              {rankedSeries.map((item, index) => {
                const key = keys[index], color = colorVar(item.color);
                const marker = { r: geometry.marker / 2, fill: color, stroke: 'var(--chart-color-stroke-gap)', strokeWidth: geometry.ringWidth };
                if (type === 'area') return <Area key={item.id} dataKey={key} name={item.label} type="linear" stroke={color}
                  strokeWidth={geometry.lineWidth} fill={color} fillOpacity={0.15} activeDot={marker} isAnimationActive={false}/>;
                if (type === 'line' || (type === 'composed' && item.mark === 'line')) return <Line key={item.id} dataKey={key}
                  name={item.label} type="linear" stroke={color} strokeWidth={geometry.lineWidth} dot={marker}
                  activeDot={marker} isAnimationActive={false}/>;
                return <Bar key={item.id} dataKey={key} name={item.label} fill={color} maxBarSize={16}
                  stackId={type === 'bar-stacked' ? 'total' : undefined} shape={barShape(geometry, index)}
                  isAnimationActive={false}>
                  {horizontal && <LabelList position="right" className="bh-chart-value-label" fill="var(--chart-color-text-value)"
                    formatter={value => isValue(value) ? (plotWidth < 350 ? formatAxis(value) : formatValue(value)) : ''}/>}
                </Bar>;
              })}
              {tooltip}
            </Cartesian>}
          </ResponsiveContainer>}
          {donut && <div className="bh-chart-total" aria-hidden="true"><strong>{formatValue(total)}</strong><span>Total</span></div>}
        </div>
        {donut && legendNode}
      </div>}
      {!empty && <ChartDataTable {...{ title, rows, series: rankedSeries, slices: donut ? slices : [], formatValue }}/>}
    </figure>
  );
}
