'use client';

import { useRef, useState } from 'react';
import { Button, Toast, type ToastNotification, type ToastType } from '../index';

const samples: Record<ToastType, [string, string]> = {
  neutral: ['Proceso registrado', 'Puedes consultar el expediente en el historial.'],
  info: ['Nueva exportación', 'El reporte de noviembre ya está disponible para consultar.'],
  success: ['Timbrado completo', 'Se timbraron 28 comprobantes correctamente.'],
  warning: ['Certificado por vencer', 'Renueva el certificado antes del 14 de diciembre.'],
  error: ['Timbrado interrumpido', 'Cinco comprobantes necesitan revisión.'],
  loading: ['Timbrado en curso', 'Estamos procesando los comprobantes del lote.'],
};

// example: toast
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
