import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const web = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(process.argv[2] ?? resolve(web, '../../output/qa/charts-2026-11-26/charts-demo.html'));
const tokens = await readFile(resolve(web, 'src/generated/tokens.css'), 'utf8');
const charts = await readFile(resolve(web, 'src/components/chart.css'), 'utf8');
const font = await readFile(resolve(web, 'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2'));
const { outputFiles } = await build({
  stdin: {
    contents: `
      import { createRoot } from 'react-dom/client';
      import { ChartExample } from './src/examples/chart';
      const page = document.querySelector('main');
      const picker = document.querySelector('select');
      picker.addEventListener('change', () => { page.dataset.dsTheme = picker.value; });
      createRoot(document.querySelector('#charts')).render(<ChartExample />);
    `,
    loader: 'tsx',
    resolveDir: web,
  },
  jsx: 'automatic',
  bundle: true,
  minify: true,
  write: false,
  legalComments: 'inline',
  define: { 'process.env.NODE_ENV': '"production"' },
});

const js = outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const html = `<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Charts · BlueHeart DS</title>
<style>
@font-face { font-family: "Manrope Variable"; src: url(data:font/woff2;base64,${font.toString('base64')}) format("woff2"); font-weight: 200 800; font-display: swap; }
${tokens}
${charts}
*,*::before,*::after { box-sizing: border-box; }
body { margin: 0; color: #0f172a; background: #f3f5fa; font: 14px/1.5 "Manrope Variable", sans-serif; }
main { max-width: 1250px; margin: auto; padding: clamp(16px, 3vw, 32px); }
header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 16px; margin-block-end: 24px; }
h1 { margin: 0 0 4px; font-size: 24px; }
p { margin: 0; color: #475569; }
label { display: grid; gap: 4px; }
select { font: inherit; color: inherit; background: white; border: 1px solid #64748b; border-radius: 8px; padding: 8px; }
</style>
</head>
<body>
<main data-ds-theme="contable">
<header>
<div><h1>Charts</h1><p>BlueHeart DS · Recharts 3.11.1 · Datos ficticios</p></div>
<label>Tema <select><option value="contable">Contable</option><option value="administrativo">Administrativo</option><option value="servicios">Servicios</option><option value="personas">Personas</option></select></label>
</header>
<div id="charts"></div>
</main>
<script>${js}</script>
</body>
</html>
`;
await mkdir(dirname(output), { recursive: true });
await writeFile(output, html);
console.log(output);
