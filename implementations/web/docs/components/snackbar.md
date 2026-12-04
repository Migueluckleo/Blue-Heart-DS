# Snackbar · React / TypeScript

Documento técnico generado por `pnpm ds:generate`. Editar la API en código, el ejemplo ejecutable o las notas de `components.registry.json`, y regenerar. No es otra aprobación del contrato visual.

Familia `SNACKBAR-001` · API local 0.1.0 · categoría retroalimentación.

## Guía semántica normativa

Fuente: [guía del contrato](../../../../specs/components/snackbar.contract.v1.0.0.md#guía-semántica-normativa).

Usa Snackbar para confirmar el resultado de una acción inmediata que puede dejarse pasar, por ejemplo al guardar un borrador. Escribe qué ocurrió y, si ayuda, identifica el registro afectado. Reserva el único CTA para una acción breve y directa, como Deshacer, y conserva el control de cierre cuando haya CTA. Usa inline para una línea y stacked cuando el texto requiera dos líneas o el CTA necesite más espacio. Para un error o un mensaje que exija lectura, utiliza un aviso persistente junto al contenido afectado.

## Uso sin backend

Confirmación breve de una acción reciente. Variantes inline y stacked, anuncio cortés, cierre y acción opcional.

```tsx
'use client';

import { useRef, useState } from 'react';
import { Button, Snackbar, type SnackbarNotification } from '@/index';

export function SnackbarExample() {
  const sequence = useRef(0);
  const [notice, setNotice] = useState<SnackbarNotification | null>(null);

  function show(layout: 'inline' | 'stacked') {
    const id = String(++sequence.current);
    if (layout === 'inline') {
      setNotice({ id, layout, message: 'Póliza P-0042 guardada como borrador.' });
      return;
    }
    setNotice({
      id, layout, showIcon: true,
      message: 'La póliza P-0042 se guardó como borrador y puedes continuar editándola desde el historial.',
      action: {
        label: 'Deshacer',
        onSelect: () => setNotice({ id: String(++sequence.current), message: 'Se deshizo el último cambio.' }),
      },
    });
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="small" label="Mostrar inline" onClick={() => show('inline')}/>
        <Button variant="secondary" size="small" label="Mostrar stacked" onClick={() => show('stacked')}/>
      </div>
      <Snackbar notification={notice} onDismiss={id => setNotice(current => current?.id === id ? null : current)}/>
    </>
  );
}
```

Ejemplo compilado en [examples/snackbar.tsx](../../src/examples/snackbar.tsx). Usa React state en memoria; recargar restaura la muestra. No hay endpoint, credencial ni persistencia implícita.

## API tipada

Importar desde [src/index.ts](../../src/index.ts), con `@/index` dentro del catálogo. Código propietario: [snackbar.tsx](../../src/components/snackbar.tsx). Los atributos HTML heredados mantienen los tipos de React; callbacks y datos controlados pertenecen a la pantalla.

```tsx
export type SnackbarLayout = 'inline' | 'stacked';

export type SnackbarDismissReason = 'timeout' | 'escape' | 'dismiss';

export interface SnackbarNotification {
  /** Use a fresh ID for each occurrence. The new ID replaces the current notification. */
  id: string;
  message: string;
  layout?: SnackbarLayout;
  showIcon?: boolean;
  icon?: Icon;
  showDismiss?: boolean;
  action?: {
    label: string;
    onSelect: () => void;
  };
}

export interface SnackbarProps {
  notification: SnackbarNotification | null;
  onDismiss: (id: string, reason: SnackbarDismissReason) => void;
}

```

## Defaults y eventos

Las firmas siguientes se extraen de las funciones, incluidos sus valores por defecto. Una prop sin asignación `=` es obligatoria o permanece undefined según su tipo; no se rellena con reglas de negocio.

```tsx
Snackbar: { notification, onDismiss }: SnackbarProps
```

Props `on…` son callbacks locales. No atribuyen autorización, carga, guardado ni resultados de negocio.

## Composición y Slots

P-SLOTS: **NOT_APPLICABLE**. Mensaje y controles con anatomía fija. Ícono intercambiable y un solo CTA tipado. ReactNode/listas tipadas son la traducción web de las regiones, no evidencia de Slots Figma. El anfitrión conserva el orden y los IDs de listas; las cantidades de las demos no son límites de producto.

## Estilos y Next.js

Importar [styles.css](../../src/styles.css) desde el layout. Consultar el manifiesto generado y los contratos vigentes para roles, modos y aliases.

Los ejemplos que usan estado/eventos requieren `'use client'`. Los datos serializables pueden venir de un Server Component; crear callbacks en una frontera cliente. No enviar funciones desde el servidor. No se requiere backend para el catálogo ni para componer con fixtures.

## Fuentes y límites

- [snackbar.contract.v1.0.0.md](../../../../specs/components/snackbar.contract.v1.0.0.md) · SHA-256 `1b8e1ec1b850bf40355e2f895ec31fc73b5ffca8d54a1f629b9f2f20f0dcc197`.

Las enmiendas sustituyen solo su alcance explícito. Los estados de aprobación, auditoría y excepciones visuales permanecen en esas fuentes. La API web inicial no certifica identidad pixel a pixel ni conformidad WCAG completa.

## Verificación

`pnpm verify` comprueba generación/cobertura, TypeScript, pruebas y build estático. `pnpm test:browser` valida los recorridos locales. [Evidencia de QA](../../../../qa/implementations/snackbar.v1.0.0.review.md) identifica alcance, resultados y límites; una demo visible por sí sola no es un PASS visual.
