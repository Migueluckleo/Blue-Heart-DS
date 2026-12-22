---
contract_schema: "sdd-project/0.2"
contract_id: "APP-SHELL-001"
amendment_id: "CTX-ESTRUCTURA-NAVEGACION-2026-12-16-PATTERNS"
name: "Estructura y navegación · Patrones de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/app-shell.contract.v1.0.0.md"
base_contract_id: "APP-SHELL-001"
applies_to: ["APP-SHELL-001", "HEADER-001", "HEADER-ACTIONS-001", "SECTION-HEADER-001", "TOP-BAR-001", "SIDEBAR-001", "MENU-ITEM-001", "BREADCRUMB-001", "BREADCRUMB-ITEM-001", "COMPANY-SELECTOR-001", "USER-SELECTOR-001"]
pattern_ids: ["CTX-ESTRUCTURA-NAVEGACION-2026-12-16"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta la coordinación contextual del bloque y enlaza las recetas completas de sus familias."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Estructura y navegación · Patrones de uso

## Guía semántica normativa

### CTX-ESTRUCTURA-NAVEGACION-2026-12-16

- **Tres niveles.** Header identifica producto/empresa/cuenta; Sidebar/TopBar organizan destinos; Section Header orienta dentro de la sección y agrupa controles locales. Mantener esa jerarquía sin duplicar acciones globales en cada tabla.
- **Primer resultado completo.** Toda plataforma o función nueva incluye Version, Actions, Company y User interaction del Header, salvo retirada explícita autorizada en el encargo. Las booleanas no dibujan bloques sin sus objetos de datos/configuración.
- **Espaciado único.** Header aporta padding superior/lateral 32 y 0 inferior; Content aporta 32 entre Header y cuerpo una sola vez. Las regiones de contenido conservan reglas Body; no sumar dos aportes para el mismo espacio ni copiar alturas de muestra.
- **Ruta, panel, filtro y acción.** Menu Item/TopBar/Sidebar navegan a destinos o expanden ramas. Tabs abre paneles del mismo contexto, Chip filtra/selecciona y Button actúa. Breadcrumb representa ancestros, no historial del navegador ni progreso.
- **Ubicación y foco.** active/current/selected conservan ubicación o selección según la familia; Focus corresponde a teclado. No convertir un cambio de foco en selección o apertura no prevista. Los controles editables mantienen foco de edición por clic también.
- **Empresa/cuenta.** Company Selector y User Selector solicitan abrir listas/menús del host; open no confirma cambio de contexto o sesión. Resolver datos pendientes, permisos y retorno de foco en el producto.

Fuentes: App Shell/Header y enmiendas de espaciado, guías de Tabs/Chips y `specs/patterns/tabs.local-navigation.amendment.v1.0.0.md`.

Por instancia registrar familia, intención, variante, tamaño, anfitrión, texto, iconos, estado, foco, Slots, datos, tema, resultado y recuperación. Conservar las regiones y operaciones de cada familia según su contrato y enmiendas vigentes.

### Patrones de cada familia

| Familia | Patrón | Receta completa |
|---|---|---|
| APP-SHELL-001 | `APP-SHELL-001-PATTERN-01` | [Formulario en el shell](../components/app-shell.contextual-usage.amendment.v1.0.0.md#app-shell-001-pattern-01) |
| APP-SHELL-001 | `APP-SHELL-001-PATTERN-02` | [Dashboard de módulos](../components/app-shell.contextual-usage.amendment.v1.0.0.md#app-shell-001-pattern-02) |
| APP-SHELL-001 | `APP-SHELL-001-PATTERN-03` | [Conversación y documento](../components/app-shell.contextual-usage.amendment.v1.0.0.md#app-shell-001-pattern-03) |
| HEADER-001 | `HEADER-001-PATTERN-01` | [Primera pantalla de una función](../components/header.contextual-usage.amendment.v1.0.0.md#header-001-pattern-01) |
| HEADER-001 | `HEADER-001-PATTERN-02` | [Conservar identidad al navegar](../components/header.contextual-usage.amendment.v1.0.0.md#header-001-pattern-02) |
| HEADER-ACTIONS-001 | `HEADER-ACTIONS-001-PATTERN-01` | [Abrir notificaciones globales](../components/header-actions.contextual-usage.amendment.v1.0.0.md#header-actions-001-pattern-01) |
| HEADER-ACTIONS-001 | `HEADER-ACTIONS-001-PATTERN-02` | [Solicitar sincronización](../components/header-actions.contextual-usage.amendment.v1.0.0.md#header-actions-001-pattern-02) |
| SECTION-HEADER-001 | `SECTION-HEADER-001-PATTERN-01` | [Listado con filtros y acción principal](../components/section-header.contextual-usage.amendment.v2.0.0.md#section-header-001-pattern-01) |
| SECTION-HEADER-001 | `SECTION-HEADER-001-PATTERN-02` | [Encabezado que debe reordenarse](../components/section-header.contextual-usage.amendment.v2.0.0.md#section-header-001-pattern-02) |
| TOP-BAR-001 | `TOP-BAR-001-PATTERN-01` | [Destinos de un módulo](../components/top-bar.contextual-usage.amendment.v1.0.0.md#top-bar-001-pattern-01) |
| TOP-BAR-001 | `TOP-BAR-001-PATTERN-02` | [Destinos que ya no caben](../components/top-bar.contextual-usage.amendment.v1.0.0.md#top-bar-001-pattern-02) |
| SIDEBAR-001 | `SIDEBAR-001-PATTERN-01` | [Conservar destinos entre presentaciones](../components/sidebar.contextual-usage.amendment.v1.0.0.md#sidebar-001-pattern-01) |
| SIDEBAR-001 | `SIDEBAR-001-PATTERN-02` | [Lista larga y tarea local](../components/sidebar.contextual-usage.amendment.v1.0.0.md#sidebar-001-pattern-02) |
| MENU-ITEM-001 | `MENU-ITEM-001-PATTERN-01` | [Destino actual de Sidebar](../components/menu-item.contextual-usage.amendment.v1.0.0.md#menu-item-001-pattern-01) |
| MENU-ITEM-001 | `MENU-ITEM-001-PATTERN-02` | [Rama con destinos hijos](../components/menu-item.contextual-usage.amendment.v1.0.0.md#menu-item-001-pattern-02) |
| BREADCRUMB-001 | `BREADCRUMB-001-PATTERN-01` | [Detalle de una póliza](../components/breadcrumb.contextual-usage.amendment.v1.0.0.md#breadcrumb-001-pattern-01) |
| BREADCRUMB-001 | `BREADCRUMB-001-PATTERN-02` | [Ruta larga y retorno compacto](../components/breadcrumb.contextual-usage.amendment.v1.0.0.md#breadcrumb-001-pattern-02) |
| BREADCRUMB-ITEM-001 | `BREADCRUMB-ITEM-001-PATTERN-01` | [Construir un eslabón de ruta](../components/breadcrumb-item.contextual-usage.amendment.v1.0.0.md#breadcrumb-item-001-pattern-01) |
| BREADCRUMB-ITEM-001 | `BREADCRUMB-ITEM-001-PATTERN-02` | [Revelar niveles omitidos](../components/breadcrumb-item.contextual-usage.amendment.v1.0.0.md#breadcrumb-item-001-pattern-02) |
| COMPANY-SELECTOR-001 | `COMPANY-SELECTOR-001-PATTERN-01` | [Cambiar empresa desde Header](../components/company-selector.contextual-usage.amendment.v1.0.0.md#company-selector-001-pattern-01) |
| COMPANY-SELECTOR-001 | `COMPANY-SELECTOR-001-PATTERN-02` | [Cambios de formulario pendientes](../components/company-selector.contextual-usage.amendment.v1.0.0.md#company-selector-001-pattern-02) |
| USER-SELECTOR-001 | `USER-SELECTOR-001-PATTERN-01` | [Abrir el menú personal](../components/user-selector.contextual-usage.amendment.v1.0.0.md#user-selector-001-pattern-01) |
| USER-SELECTOR-001 | `USER-SELECTOR-001-PATTERN-02` | [Salida con trabajo pendiente](../components/user-selector.contextual-usage.amendment.v1.0.0.md#user-selector-001-pattern-02) |
