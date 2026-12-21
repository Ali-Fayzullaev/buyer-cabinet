import { Check, Circle, Download } from "lucide-react";
import type { Invoice, Payer } from "@/data/types";
import { PAYMENT_STAGES, PAYMENT_STAGES_DONE, paymentStages, type DemoState } from "@/lib/states";
import { PayerDetails } from "./PayerDetails";

type Props = { payer: Payer; invoice: Invoice; state: DemoState };

export function OrderDetails({ payer, invoice, state }: Props) {
  const stages = paymentStages(state.payment);
  return (
    <div className="details">
      <section className="panel">
        <h2>Реквизиты плательщика</h2>
        <PayerDetails payer={payer} />
      </section>
      <section className="panel">
        <h2>Счёт и оплата</h2>
        <ol className="payment-stages" aria-label="Этапы оплаты">
          {PAYMENT_STAGES.map((label, i) => {
            const status = stages[i];
            return (
              <li key={label} className={status} aria-current={status === "current" ? "step" : undefined}>
                {status === "done" ? <Check size={15} /> : <Circle size={11} />}
                {status === "done" ? PAYMENT_STAGES_DONE[i] : label}
                <span className="sr-only">
                  {status === "done" ? "пройдено" : status === "current" ? "сейчас" : "впереди"}
                </span>
              </li>
            );
          })}
        </ol>
        <p>{state.invoiceNote}</p>
        {state.invoice !== "none" && (
          <a className="btn" href={invoice.url} download={invoice.filename}>
            <Download size={16} /> Счёт № {invoice.number} (PDF)
          </a>
        )}
        <p>{invoice.note}</p>
      </section>
    </div>
  );
}
