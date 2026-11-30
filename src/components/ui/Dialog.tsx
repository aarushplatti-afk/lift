import { useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface DialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Dialog({ open, title, onClose, children }: DialogProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onKeyDown = useFocusTrap(panelRef, { open, onClose });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/60 p-4 backdrop-blur-sm motion-safe:animate-fade-in"
      onKeyDown={onKeyDown}
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="w-full max-w-sm rounded-xl2 bg-surface p-5 shadow-raised ring-1 ring-border/60 motion-safe:animate-dialog-in"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h2 id={titleId} className="mb-2 text-title-sm font-semibold">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}
