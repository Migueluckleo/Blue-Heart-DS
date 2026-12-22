# QA de implementación · User message 1.0.1

Este registro corresponde a la corrección del color de la burbuja en los cuatro temas. El [QA del componente base](user-message.v1.0.0.review.md) conserva los resultados del alta.

**Figma PASS.** La burbuja 237:17 conserva el binding propio `VariableID:237:9` en el maestro 237:19. Se leyeron los cuatro modos en una instancia vinculada temporal que heredó el modo del contenedor. Contable resolvió #BFCEFE, Administrativo #93D3BF, Servicios #FFD8C8 y Personas #E0CAFC. La instancia oficial en Chat 242:465 conserva el mismo binding sin override de color ni de modo. El texto resuelve #0F172A y el contraste mínimo calculado es 10,47:1. El selector conserva `scopes=[]`. [Lectura Figma](../../implementations/figma/user-message-brand-2026-12-10/readback.json)

**Web PASS.** `pnpm ds:check`, `pnpm typecheck` y `pnpm build` pasaron. Chrome 149 verificó los mismos colores al cambiar de tema, la burbuja de referencia 494 × 52 px, texto largo a 320 px y la ausencia de controles. El CSS conserva el token de componente. [Prueba de galería](../../implementations/web/tests/user-message.browser.mjs) · [Ficha técnica](../../implementations/web/docs/components/user-message.md)
