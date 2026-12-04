# QA de implementación · Snackbar 1.0.0

Contrato SNACKBAR-001. [Set Oficial 1061:2](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=1061-2) en la página Snackbar 1060:24. [Lectura posterior Figma](../../implementations/figma/snackbar-2026-12-04/readback.json) · [QA web](../../output/qa/snackbar-2026-12-04/web.json).

| Control | Resultado |
|---|---|
| Figma, página y geometría | PASS. Dos masters, 440 × 48 y 440 × 76, mismos paddings, gaps y ancho 320–616 del Área de trabajo. Se conserva el orden previo de las páginas y Snackbar queda entre Sidebar y Steppers. La página contiene solo el set. |
| Figma, propiedades y anidados | PASS. Seis propiedades, valores iniciales como en la fuente, cambio inline/stacked, Message editable con máximo visual de dos líneas, visibilidades y Action expuesta con override de etiqueta. Se reutilizan Button/text 1040:94 e Icon Button/ghost 1033:132 locales en inverse. CheckCircle Fill y X Light de Phosphor. El swap de CheckCircle Fill a X Fill conservó 20 × 20 y el token de tinta. |
| TOKEN-QA-01 / TOKEN-QA-03 | PASS. Veintidós variables locales de componente, 88 cadenas comprobadas en cuatro modos y scopes vacíos. Veintiuna variables usadas en los maestros; el inset de 24 px se consume en web. Lectura de Manrope Regular 14/20 y tracking cero. Piezas anidadas conservan sus roles; los paints propios del icono opcional consumen Snackbar. |
| Superficie clara en app oscura | UNRESOLVED. Description de origen menciona la inversión. Ninguna muestra clara localizada en el Playground citado. Los cuatro modos de producto mantienen el fondo oscuro comprobado, la tinta clara y los controles inverse. |
| TOKEN-QA-02 y build | PASS. `pnpm ds:check` 54 familias, cero desactualizadas. TypeScript, 24 pruebas unitarias y export estático Next verificados. El primer build con el Node incluido en ChatGPT falló por firma de SWC; con Node 24.22.3 del runtime local, el mismo código compiló. |
| Chrome sobre el catálogo generado | PASS. Ocho geometrías en Contable, Administrativo, Servicios y Personas (1100 px inline y 360 px stacked). Verificados fondo, tinta, sombra, fuente, icono, alineación, máximo de dos líneas, insets y ancho adaptable. Cero errores de página. |
| Interacción web | PASS. Región ARIA live cortés verificada por DOM, sin mover foco en aparición. Foco visible y retorno por Escape, cierre manual, CTA, reemplazo sin cola y temporizador de 6/10 s con pausa acumulada por puntero y foco. Reloj virtual del navegador para pruebas deterministas. La salida de lectores de pantalla físicos queda fuera de esta comprobación. |

P-SLOTS NOT_APPLICABLE por anatomía fija. Description de Figma y ficha React registradas. No se publicó la biblioteca.
