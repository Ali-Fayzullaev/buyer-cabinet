import type { Invoice } from "@/data/types";
import type { DemoState } from "@/lib/states";
import { InvoiceButton } from "./InvoiceButton";

export function InvoiceCard({ invoice, state }: { invoice: Invoice; state: DemoState }) {
  const available = state.invoice !== "none";
  return (
    <section
      aria-labelledby="invoice-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 id="invoice-heading" className="text-lg font-semibold">
          Счёт
        </h2>
        {invoice.isTraining && (
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-300">
            Учебный счёт, не для оплаты
          </span>
        )}
      </div>

      {available ? (
        <>
          <p className="mt-3 text-sm">
            <span className="text-slate-600">Номер: </span>
            <span className="font-medium">{invoice.number}</span>
            {state.invoice === "preliminary" && <span className="text-slate-600"> · предварительный</span>}
          </p>
          <p className="mt-1 text-sm text-slate-700">{state.invoiceNote}</p>
        </>
      ) : (
        <p id="card-invoice-hint" className="mt-3 text-sm text-slate-700">
          {state.invoiceNote}
        </p>
      )}

      <InvoiceButton
        invoice={invoice}
        available={available}
        unavailableHintId="card-invoice-hint"
        className="mt-4 w-full sm:w-auto"
      />
      <p className="mt-3 text-xs text-slate-600">{invoice.note}</p>
    </section>
  );
}
