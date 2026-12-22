# Company selector · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `COMPANY-SELECTOR-001` · API local 0.1.0 · categoría navegación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/company-selector.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Identificar la empresa activa y solicitar abrir la lista de empresas disponibles.

Usar como selector de contexto global, normalmente en Header. No es un Dropdown de captura ni un control que confirma cambios por el mero estado open.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| COMPANY-SELECTOR-001-USE-INTENT-01 | Cambiar el contexto global de empresa | Company Selector + lista del host | La elección afecta el ámbito de operaciones y datos del producto. |
| COMPANY-SELECTOR-001-USE-INTENT-02 | Elegir una empresa en un formulario | Dropdown de captura | El dato puede ser una relación local sin cambiar todo el contexto. |
| COMPANY-SELECTOR-001-USE-INTENT-03 | Leer identidad de una empresa | Texto/Metadata | No hace falta affordance de menú si no se puede cambiar. |
| COMPANY-SELECTOR-001-USE-INTENT-04 | Filtrar una tabla por empresa | Filtro local en Section Header | No confundirlo con la empresa activa de Header. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| COMPANY-SELECTOR-001-USE-PART-01 | Buildings | Reconoce el contexto de empresa en la receta. | No intercambiar por un avatar de persona. |
| COMPANY-SELECTOR-001-USE-PART-02 | Razón social | Nombre completo accesible; truncado solo visual a una línea. | No modificar el dato para hacerlo caber. |
| COMPANY-SELECTOR-001-USE-PART-03 | RFC | Identificador visible sin elipsis según receta. | No sustituir por un ID interno o un dato inferido del nombre. |
| COMPANY-SELECTOR-001-USE-PART-04 | CaretDown | Solicita abrir la lista real del host. | No confirma cambio por sí mismo. |
| COMPANY-SELECTOR-001-USE-PART-05 | Contenedor | Botón/selector con open y controls coherentes. | No alojar la lista dentro de una anatomía fija que no ofrece ese Slot. |

### Variantes, tamaños, superficie e iconos

Cuatro estados: default, hover, focus y open. Razón social truncable visualmente a una línea, nombre completo accesible; RFC permanece visible sin elipsis. Buildings y CaretDown oficiales; no hay variantes por empresa o permiso.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| COMPANY-SELECTOR-001-USE-CONFIG-01 | companyName | Razón social vigente de la empresa activa. | No usar Empresa de muestra como dato real. |
| COMPANY-SELECTOR-001-USE-CONFIG-02 | rfc | RFC del contexto activo, legible y completo. | No rellenar con un RFC genérico por ausencia de datos. |
| COMPANY-SELECTOR-001-USE-CONFIG-03 | open=false | La lista está cerrada y la empresa sigue identificable. | No ocultar el nombre cuando no hay interacción. |
| COMPANY-SELECTOR-001-USE-CONFIG-04 | open=true | El host muestra la lista relacionada. | No asumir que la primera empresa ya quedó seleccionada. |
| COMPANY-SELECTOR-001-USE-CONFIG-05 | controls | ID de la lista/listbox real del anfitrión. | No apuntar a un nodo ausente. |
| COMPANY-SELECTOR-001-USE-CONFIG-06 | onToggle | Solicita apertura o cierre; no recibe por sí mismo una empresa elegida. | No ejecutar un cambio de contexto en el mismo gesto de abrir. |
| COMPANY-SELECTOR-001-USE-CONFIG-07 | Sin tamaño público | Conservar la receta del selector y la composición de Header. | No escalarlo como si expusiera small/medium/large. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| COMPANY-SELECTOR-001-USE-COPY-01 | Empresa | Razón social completa y RFC real | La persona comprueba el ámbito antes de operar. |
| COMPANY-SELECTOR-001-USE-COPY-02 | Seleccionada por foco | Elegir empresa mediante acción explícita | La exploración de una lista no confirma cambio. |
| COMPANY-SELECTOR-001-USE-COPY-03 | No pudimos cambiar | No se cambió la empresa; conserva el contexto anterior | El error explica si las operaciones siguen en el contexto previo. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| COMPANY-SELECTOR-001-USE-STATE-01 | Default | Empresa activa visible y lista cerrada. | La información permanece estable entre secciones. |
| COMPANY-SELECTOR-001-USE-STATE-02 | Hover | Puntero explora el selector. | No cambiar de empresa ni cargar el primer candidato como seleccionado. |
| COMPANY-SELECTOR-001-USE-STATE-03 | Focus | Ubicación de teclado en el control. | Mantener nombre con razón social y RFC. |
| COMPANY-SELECTOR-001-USE-STATE-04 | Open | El host abrió la lista. | Conservar expanded y controls según la región real. |
| COMPANY-SELECTOR-001-USE-STATE-05 | Candidato enfocado | La lista externa permite explorar empresas. | No confundir foco con confirmación del nuevo contexto. |
| COMPANY-SELECTOR-001-USE-STATE-06 | Cambio confirmado | El host aplica selección, permisos y política de datos pendientes. | Actualizar la identidad visible solo conforme al resultado real. |

#### Comportamiento que ya ofrece la implementación

open es estado controlado; onToggle solicita apertura/cierre. controls apunta a una lista real del anfitrión. El componente no contiene empresas, selección, confirmación o carga de datos automática.

#### Teclado, foco y acceso

Nombre accesible con empresa y RFC, aria-haspopup=listbox y aria-expanded. Mantener foco y gestionar el retorno al cerrar la lista. No deducir identidad o permisos del truncamiento.

### Patrones de producto

<a id="company-selector-001-pattern-01"></a>

#### COMPANY-SELECTOR-001-PATTERN-01 · Cambiar empresa desde Header

**Cuándo usar.** Una persona trabaja con varias empresas permitidas.

**Antes de interactuar.** Resolver lista, permisos, empresa activa y el impacto sobre datos pendientes; configurar controls con un ID existente.

**Interacción.** onToggle abre el listbox del host. La persona explora opciones y confirma la empresa concreta con el gesto del patrón de lista.

**Resultado.** El host aplica el cambio y actualiza nombre/RFC y datos de la pantalla coherentemente.

**Error y recuperación.** Si no puede completar el cambio, mantener o restaurar el contexto anterior y explicarlo antes de otra operación.

**Teclado y foco.** Al cerrar la lista, devolver foco al selector; el recorrido de opciones pertenece al listbox real.

**Evita.** Cambiar de empresa al abrir o al pasar foco por la primera opción, o dejar un Header que muestra una empresa mientras Body opera en otra.

<a id="company-selector-001-pattern-02"></a>

#### COMPANY-SELECTOR-001-PATTERN-02 · Cambios de formulario pendientes

**Cuándo usar.** La persona intenta cambiar de empresa durante una captura sin guardar.

**Antes de interactuar.** El host reconoce qué borrador está asociado a la empresa y qué opciones de guardar, conservar o descartar existen.

**Interacción.** Abrir la lista no destruye nada; al confirmar otro contexto, aplicar el flujo de salida que corresponda.

**Resultado.** La identidad solo cambia cuando la transición real se completa; el trabajo conservado sigue identificable.

**Error y recuperación.** Si se cancela el cambio, mantener la empresa y los datos originales sin reiniciar el formulario.

**Teclado y foco.** Las confirmaciones externas gobiernan entrada y retorno de foco; no convertir open en consentimiento.

**Evita.** Descartar datos silenciosamente o usar Company Selector como Dropdown local que solo rellena un campo.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| COMPANY-SELECTOR-001-USE-LAYOUT-01 | Razón social larga | Truncado visual a una línea con nombre completo accesible. | No truncar RFC para resolver el ancho. |
| COMPANY-SELECTOR-001-USE-LAYOUT-02 | Ubicación global | Mantenerlo en Header cuando representa el contexto de plataforma. | No repetirlo en cada fila de datos. |
| COMPANY-SELECTOR-001-USE-LAYOUT-03 | Lista externa | El host resuelve ancho, posición, búsqueda y navegación de opciones. | No atribuir esas capacidades al selector fijo. |
| COMPANY-SELECTOR-001-USE-LAYOUT-04 | Temas | Usar icono, borde y roles oficiales del producto. | No colorear empresas por permisos o severidad inventada. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Lista, empresa seleccionada, validación de contexto, cambios pendientes, permisos, carga y confirmaciones.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Opcional: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `companyName` | Requerida en su caso: `string` | Razón social completa; el truncamiento es visual. |
| `rfc` | Requerida en su caso: `string` | Identificador visible de la empresa activa; no inferirlo a partir del nombre. |
| `open` | Opcional: `boolean` | Estado abierto controlado; no equivale a seleccionar o confirmar un cambio. |
| `controls` | Opcional: `string` | ID del listbox controlado por el host; no crea la lista. |
| `onToggle` | Opcional: `() => void` | Solicita apertura/cierre; el host controla el menú y resuelve foco. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **COMPANY-SELECTOR-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: header, user-selector, dropdown-menu.

## Uso sin backend

Abre la lista local y vuelve con Escape.

```tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ImageSquareIcon } from '@phosphor-icons/react/dist/csr/ImageSquare';
import { GearIcon } from '@phosphor-icons/react/dist/csr/Gear';
import { PencilSimpleIcon } from '@phosphor-icons/react/dist/csr/PencilSimple';
import { EyeIcon } from '@phosphor-icons/react/dist/csr/Eye';
import { QuestionIcon } from '@phosphor-icons/react/dist/csr/Question';
import { CheckCircleIcon } from '@phosphor-icons/react/dist/csr/CheckCircle';
import { Button, buttonSizes, buttonVariants, Dot, Radio, RadioGroup, Toggle, Tooltip, LinearProgress, Checkbox, FileUpload, Search, BreadcrumbItem, Breadcrumb, MenuItem, TopBar, IconButton, Sidebar, Badge, Avatar, AvatarGroup, CompanySelector, UserSelector, HeaderActions, Header, Input, SectionHeader, AppShell, AppShellGridItem, Chat, ChatSidebar, ChatSidebarSection, ChatHistoryItem, UserMessage, type ChatSidebarProps, Pagination, PaginationItem, Tabs, TextArea, DropdownField, InlineNotification, Chip, Table, TableCell, TableCaptureCell, Stepper, type StepperOrientation, type DropdownEntry, type AppShellBodyLayout, type InputSize, type InputStatus, type CheckboxSelection, type FileUploadState, Loader, loaderColors, loaderSizes, type ButtonState } from '@/index';

const states: ButtonState[] = ['default', 'hover', 'pressed', 'focus', 'loading', 'disabled'];

export function CompanySelectorExample() {
  const [open, setOpen] = useState(false);
  const close = () => {setOpen(false);document.getElementById('demo-company-selector')?.focus();};
  useEffect(()=>{if(open)document.getElementById('demo-company-option')?.focus();},[open]);
  return <div className="my-4 space-y-2" onKeyDown={event=>{if(open&&event.key==='Escape')close();}}>
    <CompanySelector id="demo-company-selector" companyName="Empresa de muestra" rfc="XAXX010101000"
      open={open} onToggle={()=>setOpen(value=>!value)} controls="demo-company-list"/>
    <ul id="demo-company-list" role="listbox" aria-label="Empresas de muestra" hidden={!open}>
      <li id="demo-company-option" role="option" aria-selected="true" tabIndex={0}
        onClick={close} onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();close();}}}>
        Empresa de muestra
      </li>
    </ul>
  </div>;
}
```

Ejemplo compilado en [examples.tsx](../../src/examples.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [company-selector.tsx](../../src/components/company-selector.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export interface CompanySelectorProps {
  id?: string;
  companyName: string;
  rfc: string;
  open?: boolean;
  controls?: string;
  onToggle?: () => void;
}
```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
CompanySelector: {id,companyName,rfc,open=false,controls,onToggle}:CompanySelectorProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Anatomía fija y textos acotados. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [company-selector.contract.v1.0.0.md](../../../../specs/components/company-selector.contract.v1.0.0.md) · SHA-256 `8f25df0524c840e0386cdc279c9afbb05993f18a5f029868f0f4baa9dcd4b2f5`.
- [company-selector.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/company-selector.contextual-usage.amendment.v1.0.0.md) · SHA-256 `e26c274800530e1e72ad72f3d0b875c2548c9aa1cb5c2d9be578b03efd8d8280`.
- [contextual-use.structure-and-navigation.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.structure-and-navigation.amendment.v1.0.0.md) · SHA-256 `d6ee868dfe1c64c73dffe03260cf65674405c2bfd0e5c356b1903c84ace90773`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/header-chain.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
