"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ClipboardCheck, FileText, Package, ReceiptText, Search, Truck } from "lucide-react";
import { PROCESSING_STEPS, stepStates, type DemoState } from "@/lib/states";
import { Dialog } from "./Dialog";

const steps = {
  received: {
    icon: FileText, label: "Получена", short: "Заявка",
    detail: "Менеджер получает список товаров и проверяет количество, единицы измерения и реквизиты плательщика.",
  },
  matching: {
    icon: Search, label: "Подбор", short: "Подбор",
    detail: "Для каждой позиции менеджер уточняет цену и срок отгрузки у поставщиков. В предварительную сумму входят только товары с известной ценой.",
  },
  decision: {
    icon: ClipboardCheck, label: "Согласование", short: "Решение",
    detail: "Если подходящего предложения нет, можно согласовать заказ без этой позиции или попросить менеджера продолжить поиск.",
  },
  approved: {
    icon: ReceiptText, label: "Оплата", short: "Оплата",
    detail: "После согласования состав заказа зафиксирован. Сообщение покупателя об оплате и подтверждение поступления денег — отдельные события.",
  },
  assembling: {
    icon: Package, label: "Сборка", short: "Сборка",
    detail: "После поступления оплаты склад собирает, проверяет и упаковывает товары. Срок отгрузки каждой позиции указан в составе заявки.",
  },
  shipped: {
    icon: Truck, label: "Отгрузка", short: "Отгрузка",
    detail: "Склад передаёт заказ в доставку. При получении сверьте наименования и количество товаров с согласованной заявкой.",
  },
};

const stageLabels = { done: "Этап пройден", current: "Текущий этап", upcoming: "Впереди" };

export function StatusStepper({ state }: { state: DemoState }) {
  const [selected, setSelected] = useState<number | null>(null);
  const statuses = stepStates(state.id);
  const step = selected === null ? null : PROCESSING_STEPS[selected];

  return (
    <>
      <ol className="steps" aria-label="Этапы обработки заявки">
        {PROCESSING_STEPS.map(({ id, label }, i) => {
          const status = statuses[i];
          const Icon = status === "done" ? Check : steps[id].icon;
          return (
            <li key={id} className={status} aria-current={status === "current" ? "step" : undefined}>
              <button type="button" aria-haspopup="dialog" onClick={() => setSelected(i)}
                aria-label={`${id === "approved" ? "Оплата. " : ""}${label}. ${stageLabels[status]}. Подробнее`} title="Подробнее об этапе">
                <span className="marker"><Icon size={18} strokeWidth={status === "upcoming" ? 1.8 : 2.4} /></span>
                <span className="step-label">{steps[id].label}</span>
                <span className="short-label">{steps[id].short}</span>
              </button>
            </li>
          );
        })}
      </ol>
      {selected !== null && step && (
        <Dialog title={step.label} className="stage-dialog" onClose={() => setSelected(null)}>
          <div className="stage-info">
            <strong>Этап {selected + 1} из {statuses.length} · {stageLabels[statuses[selected]]}</strong>
            <p>{steps[step.id].detail}</p>
            {state.id === step.id ? (
              <p className="stage-now">{state.description} {state.next}</p>
            ) : (
              <Link className="btn" href={`?state=${step.id}`} scroll={false}
                onClick={() => window.scrollTo({ top: 0 })}>
                Показать этот этап в демо
              </Link>
            )}
          </div>
        </Dialog>
      )}
    </>
  );
}
