# Toast · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `TOAST-001` · API local 0.1.0 · categoría retroalimentación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/toast.contextual-usage.amendment.v1.0.0.md#guía-semántica-normativa).

Hacer visible un evento o proceso del sistema aunque la persona esté en otra parte de la experiencia.

Usar para un timbrado masivo, reporte listo o certificado por vencer fuera del contexto visible. Inline Notification explica una sección; Snackbar confirma brevemente una acción reciente.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| TOAST-001-USE-INTENT-01 | Evento de sistema fuera del contexto visible | Toast | La persona necesita enterarse aunque esté trabajando en otra región. |
| TOAST-001-USE-INTENT-02 | Condición de una sección o campo | Inline Notification / ayuda asociada | La explicación debe permanecer junto al contenido que condiciona. |
| TOAST-001-USE-INTENT-03 | Confirmación breve de acción reciente | Snackbar | Un mensaje temporal cercano al gesto no necesita la lista de eventos de Toast. |
| TOAST-001-USE-INTENT-04 | Decisión que debe resolverse antes de continuar | Flujo de confirmación del producto | Toast no bloquea ni reemplaza una confirmación destructiva. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| TOAST-001-USE-PART-01 | Icono y banda | Identifican el tipo; se conserva el significado en texto. | No tratar el icono como botón ni inventar swaps por severidad. |
| TOAST-001-USE-PART-02 | Title opcional | Resume el evento en pocas palabras. | No repetir literalmente toda la descripción. |
| TOAST-001-USE-PART-03 | Description | Explica qué pasó y qué puede hacerse; debe comprenderse sin título. | No usar texto imprescindible que solo exista durante seis segundos. |
| TOAST-001-USE-PART-04 | CTA opcional | Secondary Small con label y onSelect reales. | No confundir pulsarla con cerrar automáticamente el aviso. |
| TOAST-001-USE-PART-05 | Cierre | Ghost Small retira ese aviso por ID. | No prometer que X cancela el proceso del servidor. |
| TOAST-001-USE-PART-06 | Lista | Más nuevo primero y hasta tres visibles, con identidad estable. | No crear un aviso nuevo para cada porcentaje o cada reintento del mismo proceso. |

### Variantes, tamaños, superficie e iconos

Seis tipos: neutral, info, success, warning, error y loading. Title opcional, Description necesaria; guía de hasta tres líneas. Icono, título y cierre activos por defecto; Show action=false. CTA Secondary Small y cierre Ghost Small default. Loading reutiliza Loader medium/brand; no tiene un porcentaje propio.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| TOAST-001-USE-CONFIG-01 | neutral | Evento sin prioridad o severidad especial, como un proceso registrado. | No utilizarlo para ocultar un error real; dura 6 s. |
| TOAST-001-USE-CONFIG-02 | info | Información disponible que amplía el contexto, como reporte listo para consultar. | No presentarlo como éxito de una acción distinta; dura 6 s. |
| TOAST-001-USE-CONFIG-03 | success | Resultado confirmado, como timbrado completado. | No anunciar éxito al iniciar la petición; dura 6 s. |
| TOAST-001-USE-CONFIG-04 | warning | Condición de atención, como certificado por vencer. | No autoocultarlo a los 6 s por analogía con success; persiste. |
| TOAST-001-USE-CONFIG-05 | error | Fallo conocido con alcance y recuperación. | No dejar al usuario solo con un título genérico; persiste. |
| TOAST-001-USE-CONFIG-06 | loading | Proceso de sistema pendiente; Loader medium/brand. | No inventar porcentaje ni una duración automática; lo resuelve el host. |
| TOAST-001-USE-CONFIG-07 | showAction=true | Hay una operación útil y action aporta texto y callback. | No dibujar una CTA sin efecto real. |
| TOAST-001-USE-CONFIG-08 | showDismiss=false | El flujo determina una permanencia que se explica en el contexto. | No eliminar la posibilidad de recuperar información necesaria fuera del aviso. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| TOAST-001-USE-COPY-01 | Listo | Se timbraron 28 comprobantes | Nombra el resultado confirmado y su alcance. |
| TOAST-001-USE-COPY-02 | Algo ocurrió | El certificado vence pronto; renuévalo antes de su vencimiento real | Da contexto y siguiente paso sin inventar una fecha. |
| TOAST-001-USE-COPY-03 | Aceptar | Ver comprobantes / Revisar / Renovar | La CTA anticipa un efecto específico para ese tipo de evento. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| TOAST-001-USE-STATE-01 | Entrada en lista | Un ID nuevo representa una ocurrencia identificable. | Insertar newest-first y evitar duplicados del mismo resultado. |
| TOAST-001-USE-STATE-02 | Tres visibles | Solo los tres primeros se montan. | La información importante debe tener destino persistente; la lista no es un historial completo. |
| TOAST-001-USE-STATE-03 | Hover / foco | Se pausa el tiempo restante del aviso temporal. | No consumirlo mientras la persona intenta leer o activar la CTA. |
| TOAST-001-USE-STATE-04 | Tiempo agotado | Neutral/info/success solicitan onDismiss por timeout. | Retirar solo el ID correspondiente. |
| TOAST-001-USE-STATE-05 | Loading a resultado | Actualizar el mismo ID cambia el tipo y el contenido. | No dejar el Loading antiguo debajo del resultado nuevo. |
| TOAST-001-USE-STATE-06 | Sale y vuelve a visibles | La implementación reinicia el temporizador al volver a montarse. | No prometer una duración acumulada global que la API no conserva. |
| TOAST-001-USE-STATE-07 | Cierre manual / Escape | Cierre llama al host; no hay cierre Escape nativo en esta familia. | No trasladar a Toast los atajos de Snackbar o Tooltip. |

#### Comportamiento que ya ofrece la implementación

Lista controlada del más nuevo al más antiguo, máximo tres visibles, 24 px arriba y al final del viewport, gap 8. Neutral/info/success duran 6 s; warning/error persisten; loading termina por host o cierre. Hover/foco pausan el tiempo restante. Mismo ID permite cambiar loading a resultado; al salir y volver a los tres visibles, el temporizador se reinicia. No hay cierre Escape nativo en Toast.

#### Teclado, foco y acceso

Aparecer conserva foco. Texto completo en regiones persistentes status o alert según tipo; controles fuera del anuncio. Al cerrar desde dentro puede volver al elemento previo conectado. La acción necesita nombre y efecto real; un cierre no cancela el proceso del servidor.

### Patrones de producto

<a id="toast-001-pattern-01"></a>

#### TOAST-001-PATTERN-01 · Timbrado masivo en segundo plano

**Cuándo usar.** La persona inicia un lote y sigue trabajando en otra vista.

**Antes de interactuar.** Crear un ID para ese proceso y definir un destino persistente con detalle del lote.

**Interacción.** Mostrar loading con texto del alcance; el host mantiene estado real y evita avisos repetidos de la misma operación.

**Resultado.** Actualizar el mismo ID a success o error con cantidades reales; Ver comprobantes abre el detalle correcto.

**Error y recuperación.** Un resultado parcial explica qué falló y permite revisar sin prometer que cerrar X detiene o revierte el lote.

**Teclado y foco.** Aparecer no mueve foco. Si se cierra desde una acción interna, restaurar un destino conectado y lógico.

**Evita.** Enviar tres success independientes que oculten fallos o dejar girando el Loading tras una respuesta fallida.

<a id="toast-001-pattern-02"></a>

#### TOAST-001-PATTERN-02 · Certificado que requiere atención

**Cuándo usar.** El sistema detecta que el certificado activo necesita renovación.

**Antes de interactuar.** Comprobar el dato y el ámbito de empresa; mantener acceso permanente a la configuración afectada.

**Interacción.** Presentar warning persistente con descripción comprensible y CTA Renovar si existe ese flujo.

**Resultado.** El aviso se retira por decisión del host o cierre; renovar requiere una operación distinta que se comunica por separado.

**Error y recuperación.** Si no se puede renovar por permisos, mostrar una explicación útil en el producto sin una CTA ficticia.

**Teclado y foco.** El aviso no toma foco al aparecer; el recorrido de Tab puede llegar a Renovar y Cerrar cuando corresponde.

**Evita.** Usar autoocultado de seis segundos para una condición que debe seguir disponible o confundir X con renovado.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| TOAST-001-USE-LAYOUT-01 | Posición | 24 px arriba y al final del viewport; gap 8 entre avisos. | No colocarlo junto a Floating Actions en el borde inferior. |
| TOAST-001-USE-LAYOUT-02 | Descripción larga | Redactar para la guía de hasta tres líneas y ofrecer detalle persistente cuando se necesita más. | No truncar una consecuencia crítica para cumplir una maqueta. |
| TOAST-001-USE-LAYOUT-03 | Colisiones | Verificar ancho, zoom y elementos fijos reales del shell. | No invadir Header o contenido sin revisar el viewport. |
| TOAST-001-USE-LAYOUT-04 | Resultado accesible | Usar status o alert según tipo y mantener controles fuera del anuncio. | No volver a anunciar toda la lista por cada actualización de un elemento. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** IDs únicos, orden y vigencia, datos reales, acción, cancelación si existe, proceso confirmado y cierre por ID.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `id` | Requerida en su caso: `string` | ID estable y único para vincular el elemento o identificar un dato; no usar la etiqueta como identidad mutable. |
| `type` | Opcional: `ToastType` | neutral/info/success: temporal 6 s; warning/error: persistente; loading: proceso controlado. |
| `title` | Opcional: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `description` | Requerida en su caso: `string` | Explica alcance o siguiente paso pertinente; no reemplaza la etiqueta del control. |
| `showTitle` | Opcional: `boolean` | Visibilidad del título opcional; la descripción debe conservar significado por sí misma si se oculta. |
| `showIcon` | Opcional: `boolean` | Muestra el icono de la receta; su significado debe seguir expresado en texto cuando sea necesario. |
| `showAction` | Opcional: `boolean` | Debe ser true y existir action para dibujar el CTA; false inicialmente. |
| `showDismiss` | Opcional: `boolean` | Visibilidad del cierre según las reglas de esta familia; retirar el aviso no cambia el proceso subyacente. |
| `action` | Opcional: `{ label: string; onSelect: () => void }` | Etiqueta y onSelect reales; activar no elimina el aviso automáticamente. |
| `notifications` | Requerida en su caso: `readonly ToastNotification[]` | Lista newest-first con ID estable por aviso; solo los primeros tres se montan. |
| `onDismiss` | Requerida en su caso: `(id: string, reason: ToastDismissReason) => void` | Retirar el ID recibido; motivos timeout/dismiss. No representa cancelar el proceso. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **37 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `toast/border/width-regular` | Geometría y separación de receta. |
| `toast/color/accent/error` | Roles de contenido/estado/superficie. |
| `toast/color/accent/info` | Roles de contenido/estado/superficie. |
| `toast/color/accent/loading` | Roles de contenido/estado/superficie. |
| `toast/color/accent/neutral` | Roles de contenido/estado/superficie. |
| `toast/color/accent/success` | Roles de contenido/estado/superficie. |
| `toast/color/accent/warning` | Roles de contenido/estado/superficie. |
| `toast/color/bg/surface` | Roles de contenido/estado/superficie. |
| `toast/color/effect/shadow` | Roles de contenido/estado/superficie. |
| `toast/color/icon/error` | Roles de contenido/estado/superficie. |
| `toast/color/icon/info` | Roles de contenido/estado/superficie. |
| `toast/color/icon/neutral` | Roles de contenido/estado/superficie. |
| `toast/color/icon/success` | Roles de contenido/estado/superficie. |
| `toast/color/icon/warning` | Roles de contenido/estado/superficie. |
| `toast/color/stroke/container` | Roles de contenido/estado/superficie. |
| `toast/color/text/description` | Roles de contenido/estado/superficie. |
| `toast/color/text/title` | Roles de contenido/estado/superficie. |
| `toast/font/family` | Escala y tipografía de receta. |
| `toast/font/line-height` | Escala y tipografía de receta. |
| `toast/font/regular` | Escala y tipografía de receta. |
| `toast/font/semibold` | Escala y tipografía de receta. |
| `toast/font/size-description` | Escala y tipografía de receta. |
| `toast/font/size-title` | Escala y tipografía de receta. |
| `toast/font/tracking` | Escala y tipografía de receta. |
| `toast/radius/container` | Geometría y separación de receta. |
| `toast/size/accent-width` | Geometría y separación de receta. |
| `toast/size/icon` | Geometría y separación de receta. |
| `toast/size/shadow-blur` | Geometría y separación de receta. |
| `toast/size/shadow-offset-y` | Geometría y separación de receta. |
| `toast/size/shadow-spread` | Geometría y separación de receta. |
| `toast/size/width` | Geometría y separación de receta. |
| `toast/spacing/lg` | Geometría y separación de receta. |
| `toast/spacing/md` | Geometría y separación de receta. |
| `toast/spacing/none` | Geometría y separación de receta. |
| `toast/spacing/sm` | Geometría y separación de receta. |
| `toast/spacing/viewport-inset` | Geometría y separación de receta. |
| `toast/spacing/xs` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **TOAST-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: snackbar, inline-notification, loader.

## Uso sin backend

Aviso flotante de sistema con seis tipos, pila de hasta tres y controles opcionales.

```tsx
'use client';

import { useRef, useState } from 'react';
import { Button, Toast, type ToastNotification, type ToastType } from '@/index';

const samples: Record<ToastType, [string, string]> = {
  neutral: ['Proceso registrado', 'Puedes consultar el expediente en el historial.'],
  info: ['Nueva exportación', 'El reporte de noviembre ya está disponible para consultar.'],
  success: ['Timbrado completo', 'Se timbraron 28 comprobantes correctamente.'],
  warning: ['Certificado por vencer', 'Renueva el certificado antes del 14 de diciembre.'],
  error: ['Timbrado interrumpido', 'Cinco comprobantes necesitan revisión.'],
  loading: ['Timbrado en curso', 'Estamos procesando los comprobantes del lote.'],
};

export function ToastExample() {
  const sequence = useRef(0);
  const [notices, setNotices] = useState<ToastNotification[]>([]);
  const [result, setResult] = useState('');

  function show(type: ToastType) {
    const [title, description] = samples[type];
    const id = String(++sequence.current);
    const action = type === 'error' ? { label: 'Ver detalle', onSelect: () => setResult('Detalle del lote de ejemplo abierto.') } : undefined;
    setNotices(current => [{ id, type, title, description, showAction: Boolean(action), action }, ...current].slice(0, 3));
  }

  function complete() {
    setNotices(current => current.map(notice => notice.type === 'loading'
      ? { ...notice, type: 'success', title: samples.success[0], description: samples.success[1] } : notice));
  }

  return <>
    <div className="flex flex-wrap gap-2">
      {(Object.keys(samples) as ToastType[]).map(type => <Button key={type} variant="secondary"
        size="small" label={`Mostrar ${type}`} onClick={() => show(type)}/>)}
      <Button variant="secondary" size="small" label="Completar proceso" onClick={complete}/>
    </div>
    {result && <p>{result}</p>}
    <Toast notifications={notices} onDismiss={id => setNotices(current => current.filter(notice => notice.id !== id))}/>
  </>;
}
```

Ejemplo compilado en [examples/toast.tsx](../../src/examples/toast.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [toast.tsx](../../src/components/toast.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type ToastType = keyof typeof icons;

export type ToastDismissReason = 'timeout' | 'dismiss';

export interface ToastNotification {
  id: string;
  type?: ToastType;
  title?: string;
  description: string;
  showTitle?: boolean;
  showIcon?: boolean;
  showAction?: boolean;
  showDismiss?: boolean;
  action?: { label: string; onSelect: () => void };
}

export interface ToastProps {
  /** Notices in newest-first order. Only the first three are visible. */
  notifications: readonly ToastNotification[];
  onDismiss: (id: string, reason: ToastDismissReason) => void;
}

```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Toast: { notifications, onDismiss }: ToastProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Título, descripción, indicador y controles con anatomía y propiedades tipadas. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [toast.contract.v1.0.0.md](../../../../specs/components/toast.contract.v1.0.0.md) · SHA-256 `994611e7a2e681394c478b19841329734bbe45ffe5f6a501b20fab6c03363fd2`.
- [toast.contextual-usage.amendment.v1.0.0.md](../../../../specs/components/toast.contextual-usage.amendment.v1.0.0.md) · SHA-256 `cfbbad1870ff95dacf7aa01120b46ff92aa1b8d895bb4884522416c1c37dd592`.
- [contextual-use.feedback-and-help.amendment.v1.0.0.md](../../../../specs/patterns/contextual-use.feedback-and-help.amendment.v1.0.0.md) · SHA-256 `bade873d453c8fd9e20d15951ee69ac12e2c91d19b5ce7d37da4deaaaac6a7a3`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/toast.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
