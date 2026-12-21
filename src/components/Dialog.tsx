"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = {
  title: string;
  className: string;
  onClose: () => void;
  children: ReactNode;
};

export function Dialog({ title, className, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog ref={ref} className={className} aria-labelledby={titleId} onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="dialog-body">
        <div className="modal-header">
          <h2 id={titleId}>{title}</h2>
          <button type="button" aria-label="Закрыть" onClick={() => ref.current?.close()}>
            <X size={21} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
