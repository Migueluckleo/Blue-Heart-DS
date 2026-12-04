'use client';

import { useState } from 'react';
import { ChatHistoryItem } from '../index';

// example: chat-history-item
export function ChatHistoryItemExample() {
  const [selected, setSelected] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  return <div id="demo-chat-history-item" className="max-w-[232px] space-y-2">
    <label><input type="checkbox" checked={showNotification}
      onChange={event => setShowNotification(event.currentTarget.checked)}/> Mostrar notificación</label>
    <ChatHistoryItem title="Reembolsos de gastos de viaje" updated="1 sem" selected={selected}
      showNotification={showNotification} onSelect={() => setSelected(!selected)}/>
  </div>;
}
