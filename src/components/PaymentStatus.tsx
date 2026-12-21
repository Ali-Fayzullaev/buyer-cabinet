import { PAYMENT_LABELS, PAYMENT_STAGES, PAYMENT_STAGES_DONE, paymentStages, type DemoState } from "@/lib/states";

/** Оплата — отдельная линия от обработки: счёт не готов → ожидает оплаты → оплачено. */
export function PaymentStatus({ state }: { state: DemoState }) {
  const stages = paymentStages(state.payment);
  return (
    <div>
      <h3 className="text-sm font-medium text-slate-600">Оплата</h3>
      <p className="mt-1 text-lg font-semibold">{PAYMENT_LABELS[state.payment]}</p>
      <p className="text-sm text-slate-600">{state.paymentNote}</p>
      <ol aria-label="Этапы оплаты" className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        {PAYMENT_STAGES.map((label, i) => {
          const s = stages[i];
          return (
            <li key={label} aria-current={s === "current" ? "step" : undefined} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-slate-400">
                  →
                </span>
              )}
              <span
                className={`rounded-full px-2 py-0.5 ${
                  s === "current"
                    ? "bg-accent-50 font-semibold text-accent-800 ring-1 ring-accent-200"
                    : s === "done"
                      ? "text-slate-700"
                      : "text-slate-500"
                }`}
              >
                {s === "done" && <span aria-hidden="true">✓ </span>}
                {s === "done" ? PAYMENT_STAGES_DONE[i] : label}
                <span className="sr-only">
                  , {s === "done" ? "пройдено" : s === "current" ? "сейчас" : "впереди"}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
