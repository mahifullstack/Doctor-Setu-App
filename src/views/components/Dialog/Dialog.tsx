'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import styles from './Dialog.module.css';

interface DialogProps {
  titleId: string;
  onDismiss: () => void;
  dismissible?: boolean;
  children: ReactNode;
}

export function Dialog({ titleId, onDismiss, dismissible = true, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={styles.dialog}
      onCancel={(event) => {
        event.preventDefault();
        if (dismissible) onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && dismissible) onDismiss();
      }}
    >
      {children}
    </dialog>
  );
}

