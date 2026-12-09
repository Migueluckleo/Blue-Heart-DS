# Toast · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `TOAST-001` · API local 0.1.0 · categoría retroalimentación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/toast.contract.v1.0.0.md#guía-semántica-normativa).

Usa Toast para avisos del sistema que necesitan verse aunque la persona esté en otra parte de la experiencia. Elige neutral para un evento general, info para novedades, success para un resultado completo, warning si se requiere atención, error cuando falló el proceso y loading mientras sigue en curso. Usa título breve y describe un siguiente paso concreto. Haz «Certificado por vencer. Renueva antes del 14 de diciembre». Evita «Aviso importante» sin explicar qué ocurrió. Coloca avisos de sección en Inline Notification y confirmaciones breves con Deshacer en Snackbar.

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

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/toast.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
