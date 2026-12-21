"use client";

import { useState, type ReactNode } from "react";
import { Dialog } from "./Dialog";

type Props = {
  title: string;
  caption?: string;
  className: "art" | "thumbnail";
  children: ReactNode;
};

export function PhotoViewer({ title, caption, className, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}
        aria-haspopup="dialog" aria-label={`Увеличить изображение — ${title}`} title="Увеличить изображение">
        {children}
      </button>
      {open && (
        <Dialog title={title} className="photo-dialog" onClose={() => setOpen(false)}>
          <figure>
            {children}
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        </Dialog>
      )}
    </>
  );
}
