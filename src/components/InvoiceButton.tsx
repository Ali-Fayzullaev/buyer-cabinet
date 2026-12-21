import { Download } from "lucide-react";
import type { Invoice } from "@/data/types";

export function InvoiceButton({ invoice, available }: { invoice: Invoice; available: boolean }) {
  const label = (
    <>
      <Download size={19} strokeWidth={2.1} /> Скачать счёт <span className="filetype">PDF</span>
    </>
  );
  return available ? (
    <a className="btn primary download" href={invoice.url} download={invoice.filename}
      title={`Счёт № ${invoice.number}. ${invoice.note}`}>
      {label}
    </a>
  ) : (
    <button className="btn primary download" disabled aria-describedby="invoice-hint">{label}</button>
  );
}
