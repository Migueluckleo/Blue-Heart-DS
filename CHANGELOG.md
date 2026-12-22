# Cambios operativos

## 0.5.0

Base de reconstrucción separada del proyecto histórico. Protocolos, cierre, Graphify, catálogo y skills sobre un corte local inicialmente vacío.


## 2026-12-11 · Inline Notification y Snackbar contextual

Promoción del PDF revisado a dos guías semánticas v1.0.0 y cinco patrones: avisos persistentes, recuperación de formularios, confirmaciones temporales, feedback de selección y redacción. Referencias en contratos, catálogo web y workflows de PO/Figma. Conserva tokens/API, Focus de teclado y anclajes 24/32 px; adopta coordinación por contexto/secuencia sin nuevos offsets. Sin escritura Figma, instalación o publicación.

## 2026-12-17 · Guías contextuales y patrones

36 guías aprobadas con criterios de elección, variantes, iconos, tamaños, estados, foco, composición y recuperación. Incluyen 76 recetas y seis bloques compartidos. El catálogo web enlaza las 35 guías aplicables. [Documentación por familia](./qa/contracts/contextual-guides.v1.0.0.review.md).

## 2026-12-22 · Section Header v2.0.0

Sustituye la v1.0.0. Componente único con diez atributos de encendido y apagado, Slots Status, General actions e Inputs, controles medium y borde inferior sin fondo. Cambio incompatible en React: `metadata`/`showMetadata` pasan a `status`, `updated`, `showStatus` y `showUpdated`; `showInputs` se separa de `showActions`. App Shell y Playground migrados en Figma. Sin publicación ni instalación.

## 2026-12-22 · Tamaño predeterminado medium

Button, Icon Button, Input, Search y Dropdown item inician en medium (40 px) en Figma y React. Un control React sin `size` pasa de 48 a 40 px; Header actions declara large para conservar su receta. Seis guías y la norma de tamaños tienen versión nueva. Sin publicación ni instalación.

## 2026-12-22 · Section Header, separación superior

Padding superior 0 para conservar una sola separación de 32 px en App Shell.

## 2026-12-22 · Variables v0.1.3

El inventario general adopta el padding de 32 px y el radio 0 de Section Header v2.0.0, que antes estaban definidos dos veces. Los valores visibles no cambian. Las skills nombran la guía vigente de Buttons, v1.0.4, y el registro de contratos marca las cinco guías sustituidas.

## 2026-12-22 · Límite de consulta y citas

Las consultas de consumo admiten 96 documentos por defecto, antes 32. Chat y Formularios enlazan las versiones vigentes de User message y de los patrones de acciones. Las guías contextuales citan las huellas vigentes de sus fuentes, sin cambiar sus reglas.
