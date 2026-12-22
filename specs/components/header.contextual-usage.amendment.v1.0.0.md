---
contract_schema: "sdd-project/0.2"
contract_id: "HEADER-001"
amendment_id: "HEADER-CONTEXTUAL-USAGE-001"
name: "Header · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/header.contract.v1.0.0.md"
base_contract_id: "HEADER-001"
applies_to: ["HEADER-001"]
related_components: ["APP-SHELL-001", "HEADER-ACTIONS-001", "COMPANY-SELECTOR-001", "USER-SELECTOR-001", "LOGOS-001"]
pattern_ids: ["HEADER-001-PATTERN-01", "HEADER-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Header · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](header.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md).

## Guía semántica normativa

Identificar producto, empresa y cuenta en el nivel global de la experiencia.

Usar en App Shell; Section Header orienta la página o sección actual. Mantener Version, Actions, Company y User interaction en el primer resultado de plataforma/función; una retirada requiere la instrucción explícita que ya gobierna el sistema.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| HEADER-001-USE-INTENT-01 | Identificar producto y contexto global | Header | Empresa, cuenta y acciones globales siguen disponibles entre secciones. |
| HEADER-001-USE-INTENT-02 | Nombrar la tarea de la página | Section Header | El título local y sus filtros no sustituyen la identidad global. |
| HEADER-001-USE-INTENT-03 | Navegar entre destinos | Sidebar / TopBar | Header no es una barra arbitraria de navegación local. |
| HEADER-001-USE-INTENT-04 | Operar sobre filas seleccionadas | Floating Actions o acciones de tabla | La selección de registros no convierte una acción en global. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| HEADER-001-USE-PART-01 | Logo | Arte oficial del producto con alt y proporción conservada. | No recolorear otra marca para hacerla parecer el producto actual. |
| HEADER-001-USE-PART-02 | Version | Identifica la versión de producto real. | No copiar 2.0.0 de la muestra. |
| HEADER-001-USE-PART-03 | Release badge | Vive dentro de Version y depende de ese bloque. | No dejarlo flotando al ocultar la versión. |
| HEADER-001-USE-PART-04 | Actions | Configuración de Header Actions y sus destinos reales. | No dibujar un bloque vacío solo con showActions=true. |
| HEADER-001-USE-PART-05 | Company | Empresa activa, RFC y apertura de selección externa. | No tratarlo como un campo de captura. |
| HEADER-001-USE-PART-06 | User interaction | Cuenta activa y apertura de su menú. | No duplicar avatar o cerrar sesión como gesto implícito de abrir. |

### Variantes, tamaños, superficie e iconos

Composición fija, con booleanas por bloque. Badge de release vive dentro de Version. Logotipo con altura 40/44/48 px, ancho proporcional; default 48. Espaciado vigente: 32 px arriba y a los lados y 0 abajo. La referencia con controles 48 mide 80 px; no usar el padding inferior histórico.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| HEADER-001-USE-CONFIG-01 | logoHeight=40 | Altura autorizada cuando la composición necesita esa escala y la marca sigue legible. | No deformar su ancho para hacerlo caber. |
| HEADER-001-USE-CONFIG-02 | logoHeight=44 | Escala intermedia autorizada, con proporción original. | No derivar una altura libre por cada pantalla. |
| HEADER-001-USE-CONFIG-03 | logoHeight=48 | Default de la API y referencia habitual de la composición con controles 48. | No inferir que todo Header debe medir 96 px. |
| HEADER-001-USE-CONFIG-04 | showVersion / showReleaseBadge | Controlar versión y badge anidado; ocultar Version elimina ambos. | No mantener un badge huérfano. |
| HEADER-001-USE-CONFIG-05 | showActions / actions | Visibilidad y datos del conjunto de acciones globales. | No asumir que una booleana crea callbacks. |
| HEADER-001-USE-CONFIG-06 | showCompany / company | Bloque de empresa configurado con datos completos. | No sustituir RFC por un ID interno ilegible. |
| HEADER-001-USE-CONFIG-07 | showUser / user | Bloque de cuenta con nombre y menú real del anfitrión. | No confundir ausencia de objeto con decisión autorizada de retirar el bloque. |
| HEADER-001-USE-CONFIG-08 | Primer resultado completo | Conservar Version, Actions, Company y User salvo retirada explícita en el encargo. | No simplificar por preferencia editorial del generador. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| HEADER-001-USE-COPY-01 | Alpha 1 de muestra | Etapa de release real, si corresponde | La etiqueta no es un estado del registro ni un permiso del usuario. |
| HEADER-001-USE-COPY-02 | Empresa | Razón social y RFC vigentes | La identidad global evita operar en el contexto equivocado. |
| HEADER-001-USE-COPY-03 | Usuario | Nombre identificable de la cuenta activa | El avatar complementa el nombre accesible y no lo sustituye. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| HEADER-001-USE-STATE-01 | Inicio de pantalla | Header muestra identidad, contexto y acceso global completos. | Resolver objetos, datos y destinos antes de construir. |
| HEADER-001-USE-STATE-02 | Cambiar de sección | El contenido local cambia y el contexto global permanece. | No repetir carga de cuenta o perder empresa por cada ruta. |
| HEADER-001-USE-STATE-03 | Abrir empresa / cuenta | Los selectores cambian su propio estado open. | Header no confirma cambio ni ejecuta sesión automáticamente. |
| HEADER-001-USE-STATE-04 | Abrir acción global | Header Actions emite una identidad simbólica. | El host conecta ayuda, apps o sincronización con resultados reales. |
| HEADER-001-USE-STATE-05 | Versión oculta | showVersion=false retira su bloque y su badge. | No dejar un espacio muerto o una etiqueta de release sin versión. |
| HEADER-001-USE-STATE-06 | Ancho insuficiente | Es una condición de composición del producto, no un nuevo estado del Header. | Resolver mínimos y distribución sin retirar bloques obligatorios silenciosamente. |

#### Comportamiento que ya ofrece la implementación

Los controles delegan sus efectos a sus familias. showActions/showCompany/showUser no crean contenido sin los objetos actions/company/user. Aportar sus configuraciones completas. Ocultar Version oculta también su badge. La versión de ejemplo 2.0.0 y Alpha 1 no son datos del producto.

#### Teclado, foco y acceso

Logo con alt identificable. Acciones, empresa y cuenta con nombres y foco propios. El Header no define por sí mismo menús, permisos o sesión. No recortar un logotipo para ajustar el ancho ni inferir un breakpoint móvil.

### Patrones de producto

<a id="header-001-pattern-01"></a>

#### HEADER-001-PATTERN-01 · Primera pantalla de una función

**Cuándo usar.** Se construye una función nueva dentro de la plataforma.

**Antes de interactuar.** Aportar logo oficial, versión real y configuraciones completas de acciones, empresa y cuenta; conservar la regla de primer resultado completo.

**Interacción.** Header presenta el contexto global y delega a cada control su apertura o efecto; Section Header explica el objetivo local.

**Resultado.** La persona puede identificar producto, empresa y cuenta antes de capturar o ejecutar una operación.

**Error y recuperación.** Si faltan datos necesarios, resolver el estado de carga del producto sin inventar una empresa o usuario de muestra como dato real.

**Teclado y foco.** Los controles mantienen su orden lógico; el logo no crea una acción implícita si no hay destino definido.

**Evita.** Retirar Company o User porque se busca una cabecera más limpia, o creer que showCompany=true crea un objeto ausente.

<a id="header-001-pattern-02"></a>

#### HEADER-001-PATTERN-02 · Conservar identidad al navegar

**Cuándo usar.** La persona cambia del listado de comprobantes al detalle de uno.

**Antes de interactuar.** Mantener el mismo contexto global y actualizar el título/ruta local desde el anfitrión.

**Interacción.** Las acciones de registro viven en el detalle o tabla; Header conserva solo el conjunto global que prescribe su familia.

**Resultado.** La versión y empresa siguen coherentes con la pantalla y los destinos de ayuda/apps continúan funcionando.

**Error y recuperación.** Una pérdida de sesión o cambio de empresa se gestiona con su flujo específico, sin simularlo al abrir el selector.

**Teclado y foco.** Orientar foco al nuevo contenido local al navegar; al cerrar un menú, volver a su disparador.

**Evita.** Reutilizar el botón de notificaciones como Exportar fila o duplicar el Header dentro del contenido.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| HEADER-001-USE-LAYOUT-01 | Padding vigente | 32 px superior y lateral, cero inferior; Content aporta la separación siguiente. | No recuperar el padding inferior de la referencia histórica. |
| HEADER-001-USE-LAYOUT-02 | Altura de referencia | Con controles 48, la referencia mide 80 px; el ancho del logo deriva de su proporción. | No fijar 96 px por una maqueta antigua. |
| HEADER-001-USE-LAYOUT-03 | Nombre largo | Company conserva razón social completa accesible y RFC visible según su receta. | No alterar el nombre almacenado para ajustarlo visualmente. |
| HEADER-001-USE-LAYOUT-04 | Superficie | Conservar el fondo y las recetas actuales; los temas cambian roles de sus componentes. | No introducir Header oscuro ni Inverse general sin fuente. |
| HEADER-001-USE-LAYOUT-05 | Retirada excepcional | Solo una instrucción explícita de alcance justifica omitir un bloque requerido al inicio. | No interpretar una propiedad técnica opcional como autorización de diseño. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Identidad autorizada, versión, etapa, destinos, empresa activa, cuenta, menús y mínimos de la pantalla.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `logo` | Opcional: `{src: string; alt: string}` | Recurso oficial con src y alt; el arte conserva su proporción y colores. |
| `logoHeight` | Opcional: `40 \| 44 \| 48` | 40, 44 o 48 px; ancho calculado por proporción. |
| `version` | Opcional: `string` | Versión real de producto o eje de versión según esta familia; no copiar valores de ejemplo. |
| `showVersion` | Opcional: `boolean` | Visibilidad del bloque de versión; aplica también a su badge anidado. |
| `showReleaseBadge` | Opcional: `boolean` | Controla el badge dentro de Version; depende de showVersion. |
| `showCompany` | Opcional: `boolean` | Controla visibilidad del bloque configurado de empresa; no crea datos. |
| `showActions` | Opcional: `boolean` | Controla la región de acciones configuradas según la familia; no crea botones sin contenido. |
| `showUser` | Opcional: `boolean` | Controla visibilidad del selector de cuenta configurado; no crea sesión ni usuario. |
| `badge` | Opcional: `Pick<BadgeProps,'label'\|'showLeftIcon'\|'showRightIcon'\|'leftIcon'\|'rightIcon'>` | Edición acotada de Label e iconos del Badge de release; conserva su receta. |
| `company` | Opcional: `CompanySelectorProps` | Datos y apertura del selector de empresa; requerido para que el bloque se dibuje. |
| `actions` | Opcional: `HeaderActionsProps` | Configuración de Header Actions; sin objeto no se dibuja aunque showActions=true. |
| `user` | Opcional: `UserSelectorProps` | Datos y apertura de cuenta; sin objeto no aparece el selector. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **22 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `badge/color/bg/info` | Roles de contenido/estado/superficie. |
| `badge/radius/container` | Geometría y separación de receta. |
| `badge/size/height-medium` | Geometría y separación de receta. |
| `badge/spacing/compact` | Geometría y separación de receta. |
| `badge/spacing/inline` | Geometría y separación de receta. |
| `header/color/bg/default` | Roles de contenido/estado/superficie. |
| `header/color/divider/default` | Roles de contenido/estado/superficie. |
| `header/color/text/primary-default` | Roles de contenido/estado/superficie. |
| `header/font/family` | Escala y tipografía de receta. |
| `header/font/letter-spacing` | Escala y tipografía de receta. |
| `header/font/line-height-24` | Escala y tipografía de receta. |
| `header/font/regular` | Escala y tipografía de receta. |
| `header/font/size-16` | Escala y tipografía de receta. |
| `header/size/divider-height` | Geometría y separación de receta. |
| `header/size/divider-width` | Geometría y separación de receta. |
| `header/size/logo-height` | Geometría y separación de receta. |
| `header/size/logo-height-40` | Geometría y separación de receta. |
| `header/size/logo-height-44` | Geometría y separación de receta. |
| `header/size/min-width` | Geometría y separación de receta. |
| `header/spacing/content` | Geometría y separación de receta. |
| `header/spacing/none` | Geometría y separación de receta. |
| `header/spacing/padding` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **HEADER-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: app-shell, header-actions, company-selector, user-selector, logos.

## API tipada de referencia

```tsx
export interface HeaderProps {
  logo?: {src: string; alt: string};
  logoHeight?: 40 | 44 | 48;
  version?: string;
  showVersion?: boolean;
  showReleaseBadge?: boolean;
  showCompany?: boolean;
  showActions?: boolean;
  showUser?: boolean;
  badge?: Pick<BadgeProps,'label'|'showLeftIcon'|'showRightIcon'|'leftIcon'|'rightIcon'>;
  company?: CompanySelectorProps;
  actions?: HeaderActionsProps;
  user?: UserSelectorProps;
}
```

### Defaults observados en React

```tsx
Header({ logo={src:'/assets/contabilidad-header.png',alt:'CONTPAQi Contabilidad'},logoHeight=48,version='2.0.0',showVersion=true,showReleaseBadge=true,showCompany=true,
  showActions=true,showUser=true,badge,company,actions,user })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Huellas actualizadas el 22 de diciembre de 2026 a los bytes vigentes; las reglas de esta guía no cambian. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/header.contract.v1.0.0.md` · SHA-256 `7bf06bc618167c04ed7063bae5cdc58cfab3790a0fc958d97f9cbf8c187b5692`.
- `specs/components/header-app-shell.spacing.amendment.v1.0.0.md` · SHA-256 `9ba2bc44f4a1f8a496451921124aaf69871b20f4c52844509065285a025e6d51`.
- `specs/components/header.logo-sizing.amendment.v1.0.0.md` · SHA-256 `779482259aec80e0946f50a35d3c854f8a60d76e70669dd34b25fa2fb7c98a5e`.
- `implementations/web/src/components/header.tsx` · SHA-256 `225f245825f75d537ebc27910b1aeb0f568fa7dbf75c6cd5dbcdb2da5bd24073`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
