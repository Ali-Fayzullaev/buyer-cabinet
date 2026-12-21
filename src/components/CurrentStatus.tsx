"use client";

import Image from "next/image";
import { useState } from "react";
import type { DemoState } from "@/lib/states";
import { StatusStepper } from "./StatusStepper";

export function CurrentStatus({ state }: { state: DemoState }) {
  const { progress } = state;
  return (
    <section aria-labelledby="status-heading" className="panel tracking">
      <div className="tracking-top">
        <div className="status-copy" aria-live="polite">
          <h2 id="status-heading">{state.title}</h2>
          <p>{state.description} {state.next}</p>
          {progress && <Progress {...progress} />}
        </div>
        <div className="art">
          <Image src="/matching.webp" width={660} height={440} alt="" loading="eager" />
        </div>
      </div>
      <StatusStepper state={state} />
    </section>
  );
}

function Progress({ done, total }: { done: number; total: number }) {
  const percent = Math.round(done / total * 100);
  return (
    <div className="progress">
      <div className="flex justify-between gap-2">
        <span>Подобрано <strong>{done} из {total}</strong> позиций</span>
        <strong>{percent}%</strong>
      </div>
      <div role="progressbar" aria-label="Подобрано позиций" aria-valuemin={0}
        aria-valuemax={total} aria-valuenow={done} aria-valuetext={`${done} из ${total}`}>
        <div style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function ActionBox({ text, buttons }: NonNullable<DemoState["action"]>) {
  const [sent, setSent] = useState(false);
  return (
    <section className="action">
      <div>
        <h3>Нужно ваше действие</h3>
        <p>{text}</p>
        <p role="status">{sent && "Это демо. Действие не отправлено."}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {buttons.map((label, i) => (
          <button key={label} type="button" onClick={() => setSent(true)}
            className={i === 0 ? "btn primary" : "btn"}>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
