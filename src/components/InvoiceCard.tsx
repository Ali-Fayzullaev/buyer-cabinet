"use client";

import { Eye, Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Invoice } from "@/data/types";
import type { DemoState } from "@/lib/states";
import { InvoiceButton } from "./InvoiceButton";
import { InvoicePreview } from "./InvoicePreview";
import { PaymentStatus } from "./PaymentStatus";

type Props = { invoice: Invoice; state: DemoState };

export function InvoiceCard({ invoice, state }: Props) {
  const [preview, setPreview] = useState(false);
  const [pinned, setPinned] = useState(false);
  const buttons = useRef<HTMLDivElement>(null);
  const available = state.invoice !== "none";

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setPinned(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    }, { rootMargin: "0px 0px 10000px" });
    if (buttons.current) observer.observe(buttons.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="invoice-heading" className="panel invoice">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2 id="invoice-heading">Сумма заявки</h2>
        <PaymentStatus state={state} />
      </div>
      {state.amount === null ? (
        <p className="amount-pending">{state.totalsLabel}</p>
      ) : (
        <>
          <div className="amount">{state.amount}</div>
          <p className="amount-caption">
            {state.progress
              ? `Предварительно за ${state.progress.done} из ${state.progress.total} позиций`
              : state.totalsLabel}
          </p>
        </>
      )}
      <div className="invoice-bottom">
        <div className="invoice-controls" ref={buttons}>
          <InvoiceButton invoice={invoice} available={available} />
          {available && (
            <button type="button" className="btn preview-button" aria-haspopup="dialog"
              aria-label="Открыть счёт" title="Открыть счёт" onClick={() => setPreview(true)}>
              <Eye size={21} />
            </button>
          )}
        </div>
        <p className="note" id="invoice-hint"><Info size={16} />{state.paymentNote}</p>
      </div>
      {available && preview && <InvoicePreview invoice={invoice} onClose={() => setPreview(false)} />}
      {available && pinned && (
        <div className="mobile-invoice">
          <div><small>{state.invoice === "preliminary" ? "Предварительно" : "Сумма заявки"}</small>
            <strong>{state.amount}</strong>
          </div>
          <InvoiceButton invoice={invoice} available />
        </div>
      )}
    </section>
  );
}
