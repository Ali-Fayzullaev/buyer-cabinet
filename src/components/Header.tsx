import type { Invoice } from "@/data/types";
import { formatRub } from "@/lib/money";
import { PAYMENT_LABELS, type DemoState } from "@/lib/states";
import { InvoiceButton } from "./InvoiceButton";

type Props = {
  orderNumber: string;
  state: DemoState;
  totalKopecks: number;
  invoice: Invoice;
};

export function Header({ orderNumber, state, totalKopecks, invoice }: Props) {
  const hasInvoice = state.invoice !== "none";
  return (
    <header className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Заявка № {orderNumber}</h1>
          <dl className="mt-2 flex flex-wrap gap-2 text-sm">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1 text-accent-800 ring-1 ring-accent-200">
              <dt className="sr-only">Обработка:</dt>
              <dd className="font-medium">
                {state.title}
                {state.progress && `, ${state.progress.done} из ${state.progress.total}`}
              </dd>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-slate-700 ring-1 ring-slate-200">
              <dt>Оплата:</dt>
              <dd className="font-medium">{PAYMENT_LABELS[state.payment]}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-slate-700 sm:text-base">
            <span className="font-medium text-slate-900">Что дальше: </span>
            {state.next}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end sm:text-right">
          <p className="text-sm text-slate-600">
            {state.totalsLabel}
            <span className="block text-2xl font-semibold tabular-nums text-slate-900">
              {formatRub(totalKopecks)}
            </span>
          </p>
          <InvoiceButton
            invoice={invoice}
            available={hasInvoice}
            unavailableHintId="header-invoice-hint"
            className="w-full sm:w-auto"
          />
          {!hasInvoice && (
            <p id="header-invoice-hint" className="text-xs text-slate-600">
              {state.invoiceNote}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
