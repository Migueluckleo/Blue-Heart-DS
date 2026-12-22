---
contract_schema: "sdd-project/0.2"
contract_id: "USER-SELECTOR-001"
amendment_id: "USER-SELECTOR-CONTEXTUAL-USAGE-001"
name: "User selector · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/user-selector.contract.v1.0.0.md"
base_contract_id: "USER-SELECTOR-001"
applies_to: ["USER-SELECTOR-001"]
related_components: ["HEADER-001", "AVATAR-001", "COMPANY-SELECTOR-001"]
pattern_ids: ["USER-SELECTOR-001-PATTERN-01", "USER-SELECTOR-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# User selector · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](user-selector.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md).

## Guía semántica normativa

Solicitar las opciones de la cuenta activa desde un control reconocible.

Usar en el contexto global de cuenta, normalmente dentro de Header. Avatar solo representa identidad; User Selector agrega la acción de abrir opciones.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| USER-SELECTOR-001-USE-INTENT-01 | Abrir opciones de la cuenta activa | User Selector | Combina identidad con una solicitud de apertura del menú de cuenta. |
| USER-SELECTOR-001-USE-INTENT-02 | Representar un responsable | Avatar | La identidad por sí sola no implica un menú de sesión. |
| USER-SELECTOR-001-USE-INTENT-03 | Cambiar empresa activa | Company Selector | Es un contexto diferente de la cuenta personal. |
| USER-SELECTOR-001-USE-INTENT-04 | Cerrar sesión o cambiar usuario | Acción del menú real del host | No ocurre por el mero estado open del selector. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| USER-SELECTOR-001-USE-PART-01 | Avatar interior | Extra-large, decorativo y sin presencia en esta receta. | No duplicar el anuncio del nombre ni añadir un Dot de disponibilidad. |
| USER-SELECTOR-001-USE-PART-02 | Nombre de cuenta | name permite nombrar Cuenta de Nombre. | No depender solo de iniciales para identificar la sesión. |
| USER-SELECTOR-001-USE-PART-03 | CaretDown Light | Comunica apertura de opciones. | No interpretarlo como sesión cerrada. |
| USER-SELECTOR-001-USE-PART-04 | Contenedor | Disparador con open y controls del menú externo. | No insertar acciones dentro de una anatomía fija sin Slot. |

### Variantes, tamaños, superficie e iconos

Cuatro estados y Avatar extra-large sin presencia en la receta. Avatar puede recibir iniciales, imagen o icono, conservando su composición. CaretDown Light comunica apertura; open no es una acción de sesión.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| USER-SELECTOR-001-USE-CONFIG-01 | name | Nombre identificable de la persona de la sesión vigente. | No copiar nombres ficticios del ejemplo. |
| USER-SELECTOR-001-USE-CONFIG-02 | avatar con imagen | Representación reconocible cuando existe un recurso válido. | No hacer de la foto el único dato de identidad. |
| USER-SELECTOR-001-USE-CONFIG-03 | avatar con iniciales | Texto fiable aportado por el host cuando no se usa imagen. | No inferir identidad desde datos fiscales. |
| USER-SELECTOR-001-USE-CONFIG-04 | avatar con icono | Fallback cuando no existe representación personal utilizable. | No inventar una foto o iniciales ajenas. |
| USER-SELECTOR-001-USE-CONFIG-05 | open=true / false | Describe visibilidad del menú real de cuenta. | No confirma logout ni cambio de usuario. |
| USER-SELECTOR-001-USE-CONFIG-06 | controls | ID del menú externo existente. | No apuntar a una lista de empresas. |
| USER-SELECTOR-001-USE-CONFIG-07 | onToggle | Solicita alternar apertura; el host la aplica. | No ejecuta acciones de sesión automáticamente. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| USER-SELECTOR-001-USE-COPY-01 | JÁ como único nombre | Cuenta de José Álvarez | Las iniciales visuales no sustituyen la identidad accesible. |
| USER-SELECTOR-001-USE-COPY-02 | Abrir | Abrir opciones de la cuenta | Aclara que no se cambia ni cierra sesión al abrir. |
| USER-SELECTOR-001-USE-COPY-03 | Cerrar | Cerrar sesión como opción explícita | Distingue retirar el menú de terminar la sesión. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| USER-SELECTOR-001-USE-STATE-01 | Default | Cuenta activa y menú cerrado. | Conservar nombre accesible completo. |
| USER-SELECTOR-001-USE-STATE-02 | Hover | Exploración con puntero. | No iniciar ninguna acción de sesión. |
| USER-SELECTOR-001-USE-STATE-03 | Focus | Ubicación en navegación de teclado. | Mantener affordance y anillo sin confundirlos con open. |
| USER-SELECTOR-001-USE-STATE-04 | Open | Menú de cuenta visible con expanded coherente. | El menú externo aporta sus opciones y teclas. |
| USER-SELECTOR-001-USE-STATE-05 | Acción de sesión | Se activa una opción real del menú. | El host gestiona confirmación, servidor y resultado según operación. |
| USER-SELECTOR-001-USE-STATE-06 | Menú cerrado | Se retira el panel de opciones. | Volver al selector si sigue presente, sin mover foco por una actualización automática de avatar. |

#### Comportamiento que ya ofrece la implementación

open, controls y onToggle se conectan al menú del host. No hay lista de cuenta, cerrar sesión, cambio de usuario o política de seguridad incorporados. El Avatar interior es decorativo para evitar duplicar el nombre.

#### Teclado, foco y acceso

El control se nombra Cuenta de Nombre, con aria-haspopup=menu y expanded. Mantener navegación por teclado del menú y retorno de foco desde el anfitrión. No depender solo de las iniciales.

### Patrones de producto

<a id="user-selector-001-pattern-01"></a>

#### USER-SELECTOR-001-PATTERN-01 · Abrir el menú personal

**Cuándo usar.** La persona necesita consultar opciones de su cuenta desde Header.

**Antes de interactuar.** Aportar nombre real, representación de Avatar y menú con ID único; conservar extra-large sin presencia.

**Interacción.** onToggle solicita abrir. El host muestra opciones con semántica de menú y acciones reales, sin duplicar nombre del Avatar decorativo.

**Resultado.** Cerrar el menú conserva la sesión activa; elegir una opción inicia su flujo específico.

**Error y recuperación.** Si una operación falla, comunicarlo en el contexto pertinente y mantener clara la sesión vigente.

**Teclado y foco.** El menú gobierna foco de sus opciones y vuelve al disparador al cerrarse.

**Evita.** Tratar open=true como cambio de cuenta, usar la foto como único nombre o añadir estados de disponibilidad no incluidos.

<a id="user-selector-001-pattern-02"></a>

#### USER-SELECTOR-001-PATTERN-02 · Salida con trabajo pendiente

**Cuándo usar.** Existe una opción explícita de cerrar sesión mientras hay un borrador.

**Antes de interactuar.** Definir qué trabajo está guardado y qué política de conservación o descarte tiene el producto.

**Interacción.** Activar Cerrar sesión inicia ese flujo; abrir el selector no altera el borrador.

**Resultado.** Solo el resultado real actualiza la sesión y su pantalla de destino.

**Error y recuperación.** Cancelar la salida devuelve a la sesión y captura existentes; un fallo no debe aparentar que la sesión terminó.

**Teclado y foco.** El host conserva foco en confirmaciones y lo orienta al resultado de la sesión cuando corresponde.

**Evita.** Asignar la operación a un clic en Avatar o confundir la X del menú con terminar la sesión.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| USER-SELECTOR-001-USE-LAYOUT-01 | Header | Conservar el bloque global y su tamaño de receta. | No copiar User Selector como avatar de cada registro. |
| USER-SELECTOR-001-USE-LAYOUT-02 | Nombre largo | El nombre completo está disponible accesiblemente aunque la receta no lo dibuje entero. | No convertir iniciales en identificador único de personas distintas. |
| USER-SELECTOR-001-USE-LAYOUT-03 | Menú externo | El host resuelve posición, permisos, acciones y retorno de foco. | No atribuir listas ni política de seguridad al selector. |
| USER-SELECTOR-001-USE-LAYOUT-04 | Imagen fallida | Reutilizar el fallback de Avatar y conservar la cuenta identificable. | No cambiar el usuario real por un recurso de muestra. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Cuenta, imagen/iniciales, acciones del menú, sesión, disponibilidad y efectos reales.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Opcional: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `name` | Requerida en su caso: `string` | Nombre de la persona usado en Cuenta de Nombre; no es un identificador fiscal. |
| `avatar` | Opcional: `Pick<AvatarProps,'initials'\|'imageSrc'\|'icon'>` | Datos acotados de la representación interna; conserva tamaño y modo decorativo de la receta. |
| `open` | Opcional: `boolean` | Estado abierto controlado; no equivale a seleccionar o confirmar un cambio. |
| `controls` | Opcional: `string` | ID del menú de cuenta real; el componente no lo crea. |
| `onToggle` | Opcional: `() => void` | Solicita apertura/cierre; el host controla el menú y resuelve foco. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **1 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `avatar/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **USER-SELECTOR-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: header, avatar, company-selector.

## API tipada de referencia

```tsx
export interface UserSelectorProps {
  id?: string;
  name: string;
  avatar?: Pick<AvatarProps,'initials'|'imageSrc'|'icon'>;
  open?: boolean;
  controls?: string;
  onToggle?: () => void;
}
```

### Defaults observados en React

```tsx
UserSelector({ id,name,avatar,open=false,controls,onToggle })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/user-selector.contract.v1.0.0.md` · SHA-256 `03032f86629b08c0f51410c729e7494266f1daef35ea5a44c9705db47e0720c5`.
- `implementations/web/src/components/user-selector.tsx` · SHA-256 `0b4094ff35ad0988c83261aa35121587a83a6dc5e31ba8963833e65b041c309d`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
