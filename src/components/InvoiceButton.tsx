import type { Invoice } from "@/data/types";

type Props = {
  invoice: Invoice;
  available: boolean;
  /** id элемента с пояснением, почему счёта нет. */
  unavailableHintId?: string;
  className?: string;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold";

/** «Скачать счёт (PDF)»: реальная ссылка с download, либо неактивная кнопка с пояснением. */
export function InvoiceButton({ invoice, available, unavailableHintId, className = "" }: Props) {
  if (!available) {
    return (
      <button
        type="button"
        disabled
        aria-describedby={unavailableHintId}
        className={`${base} cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-500 ${className}`}
      >
        <DownloadIcon />
        Скачать счёт (PDF)
      </button>
    );
  }
  return (
    <a
      href={invoice.url}
      download={invoice.filename}
      className={`${base} bg-accent-700 text-white shadow-sm hover:bg-accent-800 ${className}`}
    >
      <DownloadIcon />
      Скачать счёт (PDF)
    </a>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-4 shrink-0">
      <path d="M10 3a1 1 0 0 1 1 1v7.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L9 11.6V4a1 1 0 0 1 1-1ZM4 15a1 1 0 0 1 1 1h10a1 1 0 1 1 2 0 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 1 1 0 0 1 1-1Z" />
    </svg>
  );
}
