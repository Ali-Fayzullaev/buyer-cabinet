"use client";

import Image from "next/image";
import { ExternalLink, Minus, Plus } from "lucide-react";
import { useState } from "react";
import type { Invoice } from "@/data/types";
import { Dialog } from "./Dialog";
import { InvoiceButton } from "./InvoiceButton";

export function InvoicePreview({ invoice, onClose }: { invoice: Invoice; onClose: () => void }) {
  const [zoom, setZoom] = useState(100);
  return (
    <Dialog title={`Счёт № ${invoice.number}`} className="preview-dialog" onClose={onClose}>
      <div className="preview-tools">
        <button aria-label="Уменьшить" disabled={zoom === 100} onClick={() => setZoom(zoom - 25)}>
          <Minus size={18} />
        </button>
        <button title="По ширине окна" aria-label="Сбросить масштаб" onClick={() => setZoom(100)}>
          {zoom}%
        </button>
        <button aria-label="Увеличить" disabled={zoom === 300} onClick={() => setZoom(zoom + 25)}>
          <Plus size={18} />
        </button>
        <a className="ml-auto" href={invoice.url} target="_blank" rel="noopener noreferrer">
          Открыть PDF <ExternalLink size={15} />
        </a>
      </div>
      <div className="document-scroll" tabIndex={0} role="region" aria-label="Страница счёта">
        <Image src="/materials/invoice-preview.webp" width={1786} height={2526}
          alt={`Учебный счёт № ${invoice.number}. Товары и суммы перечислены в составе заявки.`}
          loading="eager" style={{ width: `${zoom}%` }} />
      </div>
      <div className="preview-bottom">
        <p>Учебный счёт. Данные в PDF не меняются при переключении этапов.</p>
        <InvoiceButton invoice={invoice} available />
      </div>
    </Dialog>
  );
}
