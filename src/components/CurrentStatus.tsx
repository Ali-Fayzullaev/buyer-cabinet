"use client";

import { useState } from "react";
import type { DemoState } from "@/lib/states";
import { PaymentStatus } from "./PaymentStatus";
import { StatusStepper } from "./StatusStepper";

/** Блок статуса: степпер, что происходит, что дальше, нужное действие и оплата. */
export function CurrentStatus({ state }: { state: DemoState }) {
  return (
    <section
      aria-labelledby="status-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <h2 id="status-heading" className="sr-only">
        Статус заявки
      </h2>
      <div className="grid gap-6 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-8">
        <StatusStepper state={state} />

        <div className="space-y-5">
          <div>
            <p className="text-sm font-medium text-accent-700">Сейчас</p>
            <h3 className="mt-0.5 text-lg font-semibold">{state.title}</h3>
            <p className="mt-1 text-slate-700">{state.description}</p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-slate-600">Что дальше</h4>
            <p className="mt-1 text-slate-800">{state.next}</p>
          </div>

          {state.action && (
            // key сбрасывает сообщение «Прототип…» при смене состояния.
            <ActionBox key={state.id} text={state.action.text} buttons={state.action.buttons} />
          )}

          <div className="border-t border-slate-100 pt-5">
            <PaymentStatus state={state} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** «Нужно ваше действие»: заметно (акцентная рамка), но не тревожно-красное. */
function ActionBox({ text, buttons }: { text: string; buttons: string[] }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="rounded-xl border-l-4 border-accent-600 bg-accent-50 p-4">
      <h4 className="font-semibold text-accent-800">Нужно ваше действие</h4>
      <p className="mt-1 text-slate-800">{text}</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {buttons.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setSent(true)}
            className={`min-h-11 rounded-lg px-4 py-2 text-sm font-semibold ${
              i === 0
                ? "bg-accent-700 text-white hover:bg-accent-800"
                : "border border-accent-200 bg-white text-accent-800 hover:bg-accent-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-slate-700">
        {sent ? "Прототип: действие не отправляется." : ""}
      </p>
    </div>
  );
}
