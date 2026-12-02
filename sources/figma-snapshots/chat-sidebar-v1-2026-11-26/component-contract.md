# Chat Sidebar V1 · Revisión del encabezado

Lectura de Figma del 2026-11-26T22:43:16.334Z en modo solo lectura. Inspección completa de los dos maestros V1. [Panel](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=711-328) · [Rail](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=711-354) · [Modelo YAML](component-contract.yaml) · [Lectura JSON](readback.json).

## Identidad y cambios

El Panel `711:328` sigue en el set `258:3326`, con V2 como variante predeterminada. La lectura directa de `711:329` muestra el orden **Título → Buscar chats → Cerrar historial de chats**. La [lectura de referencia](../../../implementations/figma/chat-sidebar-v1-2026-11-24/readback.json) registraba **Cerrar historial de chats → Título → Buscar chats**. Las posiciones se miden desde el origen del encabezado.

| Capa | ID | Posición X antes y ahora (px) | Tamaño (px) |
|---|---|---:|---:|
| Title | `711:335` | 40 → 0 | 198 × 20 |
| Buscar chats | `711:336` | 246 → 206 | 32 × 32 |
| Cerrar historial de chats | `711:330` | 0 → 246 | 32 × 32 |

El encabezado usa Auto Layout horizontal, separación de 8 px y ancho Fill. El título mantiene la propiedad `History title#711:2` y ocupa el ancho libre. Ambos botones son instancias de Icon Button Ghost small. Buscar muestra MagnifyingGlass. Cerrar muestra X y mantiene el relleno asociado a `chat-sidebar/v1/color/bg/disclosure`.

## Slots e interacciones

Los maestros V1 mantienen sus IDs. Rail mide 64 px de ancho y Panel tiene 310 px de referencia, con rango de 264–310 px. Ambos conservan el Slot `Content#258:0`. En Panel, el encabezado y Chat Plan Usage permanecen fuera de Content. Se observó la conexión de apertura y cierre entre ambos modos mediante Change to. Buscar expone una reacción de entrada del puntero a la variante del botón `59:165`. La lectura de Figma permite comprobar esa reacción visual. La búsqueda de producto y la tabulación requieren un consumidor en ejecución.

## Dependencias y cobertura

Se inspeccionaron 98 capas de V1, incluidas 15 invisibles. Se resolvieron 39 instancias ligadas a 16 maestros y 84 variables directas. Se siguieron sus aliases hasta sus valores. Se observaron 0 estilos nombrados. El inventario del set conserva las once variantes. El cotejo histórico incluyó 46 capas y 53 referencias de variables. Las diferencias observadas se concentran en las tres posiciones del encabezado.

React conserva el orden Cerrar historial de chats → Título → Buscar chats en `ChatSidebarV1`. El cambio documentado corresponde a Figma. [Código web](../../../implementations/web/src/components/chat-sidebar.tsx).
