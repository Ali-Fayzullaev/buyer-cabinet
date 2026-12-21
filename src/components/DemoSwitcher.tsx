"use client";

import { useRef } from "react";
import Link from "next/link";
import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";
import { PROCESSING_STEPS, type StepId } from "@/lib/states";

export function DemoSwitcher({ current }: { current: StepId }) {
  const details = useRef<HTMLDetailsElement>(null);
  function close() {
    if (details.current) {
      details.current.open = false;
      details.current.querySelector("summary")?.focus();
    }
  }
  return (
    <details className="demo" ref={details}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={event => { if (event.key === "Escape") close(); }}>
      <summary className="btn">
        <SlidersHorizontal size={16} />
        <span className="hidden sm:inline">Сменить этап</span>
        <span className="sm:hidden">Этапы</span>
        <ChevronDown size={15} />
      </summary>
      <nav aria-label="Демо: состояние заявки">
        <p>Этап обработки заявки</p>
        {PROCESSING_STEPS.map((step, i) => (
          <Link key={step.id} href={`?state=${step.id}`} scroll={false} onClick={close}
            aria-current={step.id === current ? "page" : undefined}>
            <span>{i + 1}</span>{step.label}
            {step.id === current && <Check className="ml-auto" size={17} />}
          </Link>
        ))}
      </nav>
    </details>
  );
}
