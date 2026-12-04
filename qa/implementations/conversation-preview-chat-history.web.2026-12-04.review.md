# QA web · Preview de Conversation Response y notificación de Chat History Item

2026-12-04 · P07 PASS para los dos cambios web.

## Conversation Response

El catálogo de producción cargó en Chrome y mostró el preview para BENI y NAVI con viewport de 1100, 600 y 360 px. El título llenó el espacio disponible y aumentó su altura al reducir el ancho. El Badge conservó su caja intrínseca y quedó alineado al inicio de la fila. En las seis mediciones se comprobaron gap interno de 8 px, icono de 24 px, gap exterior de 16 px, padding de 16 px, borde de 1 px y ajuste de altura al contenido. El preview permaneció informativo y sin paradas de foco. Mostrar previews retiró y restauró la región del catálogo.

## Chat History Item

El ejemplo parte con `showNotification=false`. En Contable, Administrativo, Servicios y Personas, Espacio sobre el control de ejemplo mostró el Dot oficial de 8 × 8 px con 4 px de inset superior y final y borde de 1 px. Su caja quedó fuera del flujo, sin cambio en la medida de la fila o del título. El indicador fue decorativo y careció de interacción de puntero. Tab llegó al botón con foco visible. Enter alternó selección y `aria-current`; el indicador mantuvo su visibilidad hasta apagar la opción. El título accesible de la fila se conservó.

## Comandos y alcance

`pnpm ds:generate` y `pnpm verify` en implementations/web. Pasaron `pnpm ds:check` con 53 familias cubiertas, TypeScript, 24 pruebas de Node y exportación estática Next. Chrome probó las entradas reales del catálogo local con cero errores de página y solicitudes externas bloqueadas. El QA conserva el alcance histórico de Figma de los dos contratos.

[Prueba reproducible](../../implementations/web/tests/conversation-preview-chat-history.browser.mjs) · [Mediciones y resultado](../../output/qa/conversation-preview-chat-history-2026-12-04/browser.json) · [Ficha Preview](../../implementations/web/docs/components/conversation-response.md) · [Ficha Chat History Item](../../implementations/web/docs/components/chat-history-item.md).
