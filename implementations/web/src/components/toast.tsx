'use client';

import { CheckCircleIcon } from '@phosphor-icons/react/dist/csr/CheckCircle';
import { ConfettiIcon } from '@phosphor-icons/react/dist/csr/Confetti';
import { InfoIcon } from '@phosphor-icons/react/dist/csr/Info';
import { WarningIcon } from '@phosphor-icons/react/dist/csr/Warning';
import { XCircleIcon } from '@phosphor-icons/react/dist/csr/XCircle';
import { XIcon } from '@phosphor-icons/react/dist/csr/X';
import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from 'react';
import recipe from '../generated/toast-behavior.json';
import { Button } from './button';
import { IconButton } from './icon-button';
import { Loader } from './loader';

const icons = { neutral: ConfettiIcon, info: InfoIcon, success: CheckCircleIcon,
  warning: WarningIcon, error: XCircleIcon, loading: null };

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

function ToastNotice({ notice, onDismiss }: { notice: ToastNotification; onDismiss: ToastProps['onDismiss'] }) {
  const { id, type = 'neutral', title, description, action, showAction = false,
    showDismiss = true, showIcon = true, showTitle = true } = notice;
  const Glyph = icons[type];
  const duration = recipe.types[type].durationMs;
  const previousFocus = useRef<HTMLElement | null>(null);
  const pointerInside = useRef(false);
  const focusInside = useRef(false);
  const syncTimer = useRef(() => {});
  const closing = useRef(false);

  function finish(reason: ToastDismissReason) {
    if (closing.current) return;
    closing.current = true;
    if (focusInside.current && previousFocus.current?.isConnected) {
      previousFocus.current.focus({ preventScroll: true });
    }
    onDismiss(id, reason);
  }

  const expire = useEffectEvent(() => finish('timeout'));

  useEffect(() => {
    closing.current = false;
    if (duration === null) return;
    let timer: number | undefined;
    let remaining = duration;
    let startedAt = 0;

    function sync() {
      const paused = pointerInside.current || focusInside.current;
      if (paused && timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
        remaining = Math.max(0, remaining - (performance.now() - startedAt));
      } else if (!paused && timer === undefined && !closing.current) {
        startedAt = performance.now();
        timer = window.setTimeout(expire, remaining);
      }
    }

    syncTimer.current = sync;
    sync();
    return () => {
      window.clearTimeout(timer);
      syncTimer.current = () => {};
    };
  }, [duration, type]);

  return (
    <article className="bh-toast" data-blueheart="toast" data-type={type}
      onPointerEnter={() => { pointerInside.current = true; syncTimer.current(); }}
      onPointerLeave={() => { pointerInside.current = false; syncTimer.current(); }}
      onFocusCapture={event => {
        if (event.relatedTarget instanceof HTMLElement && !event.currentTarget.contains(event.relatedTarget)) {
          previousFocus.current = event.relatedTarget;
        }
        focusInside.current = true;
        syncTimer.current();
      }}
      onBlurCapture={event => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        focusInside.current = false;
        syncTimer.current();
      }}>
      <div className="bh-toast-accent" aria-hidden="true"/>
      <div className="bh-toast-content">
        {showIcon && (Glyph
          ? <Glyph className="bh-toast-indicator" weight={type === 'neutral' ? 'regular' : 'fill'} aria-hidden="true"/>
          : <span className="bh-toast-loader" aria-hidden="true"><Loader size="medium" color="brand"/></span>)}
        <div className="bh-toast-body">
          <div className="bh-toast-text">
            {showTitle && title && <p className="bh-toast-title">{title}</p>}
            <p className="bh-toast-description">{description}</p>
          </div>
          {showAction && action && <Button variant="secondary" size="small" label={action.label} onClick={action.onSelect}/>}
        </div>
        {showDismiss && <IconButton variant="ghost" size="small" icon={XIcon}
          label={recipe.dismissLabel} onClick={() => finish('dismiss')}/>}
      </div>
    </article>
  );
}

export function Toast({ notifications, onDismiss }: ToastProps) {
  const visible = notifications.slice(0, recipe.maxVisible);
  const previous = useRef(new Map<string, string>());
  const [announcement, setAnnouncement] = useState({ serial: 0, status: '', alert: '' });

  useEffect(() => {
    const next = new Map<string, string>();
    const changed = { status: [] as string[], alert: [] as string[] };
    for (const notice of visible) {
      const type = notice.type ?? 'neutral';
      const message = [notice.showTitle !== false && notice.title, notice.description].filter(Boolean).join('. ');
      const signature = JSON.stringify([type, message]);
      next.set(notice.id, signature);
      if (signature !== previous.current.get(notice.id)) changed[recipe.types[type].liveRole as 'status' | 'alert'].push(message);
    }
    previous.current = next;
    if (changed.status.length || changed.alert.length) {
      setAnnouncement(current => ({
        serial: current.serial + 1, status: changed.status.join(' '), alert: changed.alert.join(' '),
      }));
    }
  }, [visible]);

  return (
    <>
      <span className="sr-only" role="status" aria-atomic="true" data-toast-status>
        <span key={announcement.serial}>{announcement.status}</span>
      </span>
      <span className="sr-only" role="alert" aria-atomic="true" data-toast-alert>
        <span key={announcement.serial}>{announcement.alert}</span>
      </span>
      {visible.length > 0 && <div className="bh-toast-stack" style={{ '--bh-toast-max-lines': recipe.descriptionMaxLines } as CSSProperties}>
        {visible.map(notice => <ToastNotice key={notice.id} notice={notice} onDismiss={onDismiss}/>)}
      </div>}
    </>
  );
}
