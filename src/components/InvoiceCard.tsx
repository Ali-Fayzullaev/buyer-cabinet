import { Info } from "lucide-react";
import type { Invoice } from "@/data/types";
import { formatRub } from "@/lib/money";
import type { DemoState } from "@/lib/states";
import { InvoiceButton } from "./InvoiceButton";
import { PaymentStatus } from "./PaymentStatus";

type Props = { invoice: Invoice; state: DemoState; total: number };

export function InvoiceCard({ invoice, state, total }: Props) {
  return (
    <section aria-labelledby="invoice-heading" className="panel invoice">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2 id="invoice-heading">Сумма заявки</h2>
        <PaymentStatus state={state} />
      </div>
      <div className="amount">{formatRub(total)}</div>
      <p className="amount-caption">
        {state.progress
          ? `Предварительно за ${state.progress.done} из ${state.progress.total} позиций`
          : state.totalsLabel}
      </p>
      <div className="invoice-bottom">
        <InvoiceButton invoice={invoice} available={state.invoice !== "none"} />
        <p className="note" id="invoice-hint"><Info size={16} />{state.paymentNote}</p>
      </div>
    </section>
  );
}
