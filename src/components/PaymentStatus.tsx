import { Check } from "lucide-react";
import { PAYMENT_LABELS, type DemoState } from "@/lib/states";

export function PaymentStatus({ state }: { state: DemoState }) {
  return (
    <span className={`badge ${state.payment}`}>
      {state.payment === "paid" && <Check size={14} strokeWidth={2.5} />}
      <span className="sr-only">Оплата </span>
      {PAYMENT_LABELS[state.payment]}
    </span>
  );
}
