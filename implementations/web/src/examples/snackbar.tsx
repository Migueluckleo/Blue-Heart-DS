'use client';

import { useRef, useState } from 'react';
import { Button, Snackbar, type SnackbarNotification } from '../index';

// example: snackbar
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
