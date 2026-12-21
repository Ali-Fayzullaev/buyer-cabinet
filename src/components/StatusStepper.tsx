import { Check, ClipboardCheck, FileText, Package, ReceiptText, Search, Truck } from "lucide-react";
import { PROCESSING_STEPS, stepStates, type DemoState } from "@/lib/states";

const steps = {
  received: { icon: FileText, label: "Получена" },
  matching: { icon: Search, label: "Подбор" },
  decision: { icon: ClipboardCheck, label: "Согласование" },
  approved: { icon: ReceiptText, label: "Счёт" },
  assembling: { icon: Package, label: "Сборка" },
  shipped: { icon: Truck, label: "Отгрузка" },
};

export function StatusStepper({ state }: { state: DemoState }) {
  const statuses = stepStates(state.id);
  return (
    <ol className="steps" aria-label="Этапы обработки заявки">
      {PROCESSING_STEPS.map(({ id, label }, i) => {
        const status = statuses[i];
        const Icon = status === "done" ? Check : steps[id].icon;
        return (
          <li key={id} className={status} aria-current={status === "current" ? "step" : undefined}>
            <span className="marker"><Icon size={18} strokeWidth={status === "upcoming" ? 1.8 : 2.4} /></span>
            <span aria-hidden="true" className="step-label">{steps[id].label}</span>
            <span aria-hidden="true" className="short-label">
              {id === "decision" ? "Решение" : id === "received" ? "Заявка" : steps[id].label}
            </span>
            <span className="sr-only">{label}, {{done: "пройдено", current: "сейчас", upcoming: "впереди"}[status]}</span>
          </li>
        );
      })}
    </ol>
  );
}
