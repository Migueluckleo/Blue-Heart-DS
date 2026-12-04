'use client';

import { CheckCircleIcon } from '@phosphor-icons/react/dist/csr/CheckCircle';
import { XIcon } from '@phosphor-icons/react/dist/csr/X';
import type { Icon } from '@phosphor-icons/react';
import { useEffect, useEffectEvent, useRef } from 'react';
import behavior from '../generated/snackbar-behavior.json';
import { Button } from './button';
import { IconButton } from './icon-button';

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

function SnackbarNotice({ notification, onDismiss }: {
  notification: SnackbarNotification;
  onDismiss: SnackbarProps['onDismiss'];
}) {
  const { id, message, layout = 'inline', showIcon = false, icon: Glyph = CheckCircleIcon,
    showDismiss = true, action } = notification;
  const root = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const paused = useRef({ pointer: false, focus: false });
  const syncTimer = useRef(() => {});
  const duration = action ? behavior.withActionDurationMs : behavior.durationMs;

  function finish(reason: SnackbarDismissReason) {
    if (root.current?.contains(document.activeElement) && previousFocus.current?.isConnected) {
      previousFocus.current.focus({ preventScroll: true });
    }
    onDismiss(id, reason);
  }

  const expire = useEffectEvent(() => finish('timeout'));
  const escape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === behavior.dismissKey && !event.defaultPrevented) finish('escape');
  });

  useEffect(() => {
    let timer: number | undefined;
    let remaining = duration;
    let startedAt = 0;

    function sync() {
      const suspended = paused.current.pointer || paused.current.focus;
      if (suspended && timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
        remaining = Math.max(0, remaining - (performance.now() - startedAt));
      } else if (!suspended && timer === undefined) {
        startedAt = performance.now();
        timer = window.setTimeout(expire, remaining);
      }
    }

    const onKeyDown = (event: KeyboardEvent) => escape(event);
    syncTimer.current = sync;
    sync();
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      syncTimer.current = () => {};
    };
  }, [duration]);

  return (
    <div className="bh-snackbar-position">
      <div ref={root} className="bh-snackbar" data-blueheart="snackbar" data-layout={layout}
        onPointerEnter={() => { paused.current.pointer = true; syncTimer.current(); }}
        onPointerLeave={() => { paused.current.pointer = false; syncTimer.current(); }}
        onFocusCapture={event => {
          if (event.relatedTarget instanceof HTMLElement && !event.currentTarget.contains(event.relatedTarget)) {
            previousFocus.current = event.relatedTarget;
          }
          paused.current.focus = true;
          syncTimer.current();
        }}
        onBlurCapture={event => {
          if (event.currentTarget.contains(event.relatedTarget)) return;
          paused.current.focus = false;
          syncTimer.current();
        }}>
        <div className="bh-snackbar-content">
          {showIcon && <Glyph className="bh-snackbar-icon" weight="fill" aria-hidden="true" focusable="false"/>}
          <span className="bh-snackbar-message">{message}</span>
        </div>
        {(action || showDismiss) && <div className="bh-snackbar-actions">
          {action && <Button variant="text" size="small" surface="inverse" label={action.label} onClick={action.onSelect}/>}
          <IconButton variant="ghost" size="small" surface="inverse" icon={XIcon}
            label={behavior.dismissLabel} onClick={() => finish('dismiss')}/>
        </div>}
      </div>
    </div>
  );
}

export function Snackbar({ notification, onDismiss }: SnackbarProps) {
  return (
    <>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true" data-snackbar-status>
        {notification && <span key={notification.id}>{notification.message}</span>}
      </span>
      {notification && <SnackbarNotice key={notification.id} notification={notification} onDismiss={onDismiss}/>}
    </>
  );
}
