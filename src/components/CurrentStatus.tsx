"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowDownRight } from "lucide-react";
import { useState } from "react";
import type { DemoState, StepId } from "@/lib/states";
import { StatusStepper } from "./StatusStepper";
import { PhotoViewer } from "./PhotoViewer";

type Props = { state: DemoState; onPending: () => void };

export function CurrentStatus({ state, onPending }: Props) {
  return (
    <section aria-labelledby="status-heading" className="panel tracking">
      <div className="tracking-top" key={state.id}>
        <div className="status-copy">
          <h2 id="status-heading">{state.title}</h2>
          <p>{state.description} {state.next}</p>
          {state.progress && <Progress {...state.progress} onPending={onPending} />}
        </div>
        <PhotoViewer className="art" title={state.title}>
          <Image src={`/${state.id}.webp`} width={660} height={440} alt="" loading="eager" />
        </PhotoViewer>
      </div>
      <StatusStepper state={state} key={`steps-${state.id}`} />
    </section>
  );
}

function Progress({ done, total, onPending }: { done: number; total: number; onPending: () => void }) {
  const percent = Math.round(done / total * 100);
  return (
    <div className="progress">
      <button type="button" className="progress-link" onClick={onPending} aria-controls="items"
        title="Показать позиции в подборе">
        <span>Подобрано <strong>{done} из {total}</strong> позиций <ArrowDownRight size={15} /></span>
        <strong>{percent}%</strong>
        <span className="sr-only">Показать позиции в подборе</span>
      </button>
      <div role="progressbar" aria-label="Подобрано позиций" aria-valuemin={0}
        aria-valuemax={total} aria-valuenow={done} aria-valuetext={`${done} из ${total}`}>
        <div style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function ActionBox({ text, buttons }: NonNullable<DemoState["action"]>) {
  const [reported, setReported] = useState(false);
  const router = useRouter();

  function act(target: StepId | "report") {
    if (target === "report") {
      setReported(true);
      return;
    }
    router.push(`?state=${target}`, { scroll: false });
    window.scrollTo({ top: 0 });
  }

  return (
    <section className="action">
      <div role="status">
        <h3>{reported ? "Ждём подтверждения оплаты" : "Нужно ваше действие"}</h3>
        <p>{reported
          ? "В демо сообщение об оплате отмечено локально. Сборка начнётся после подтверждения поступления денег."
          : text}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {reported ? (
          <button type="button" className="btn" onClick={() => act("assembling")}>
            Демо · Подтвердить поступление
          </button>
        ) : buttons.map(({ label, target }, i) => (
          <button key={label} type="button" onClick={() => act(target)}
            className={i === 0 ? "btn primary" : "btn"}>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
