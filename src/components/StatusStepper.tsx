import { PROCESSING_STEPS, stepStates, type DemoState, type StepState } from "@/lib/states";

const SR_TEXT: Record<StepState, string> = {
  done: "пройдено",
  current: "сейчас",
  upcoming: "впереди",
};

/** Вертикальный степпер этапов обработки: пройдено, сейчас, дальше. */
export function StatusStepper({ state }: { state: DemoState }) {
  const states = stepStates(state.id);
  return (
    <ol aria-label="Этапы обработки заявки" className="space-y-0">
      {PROCESSING_STEPS.map((step, i) => {
        const s = states[i];
        const isLast = i === PROCESSING_STEPS.length - 1;
        return (
          <li
            key={step.id}
            aria-current={s === "current" ? "step" : undefined}
            className="relative flex gap-3 pb-5 last:pb-0"
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute top-7 left-[13px] h-[calc(100%-1.75rem)] w-0.5 ${
                  s === "done" ? "bg-accent-600" : "bg-slate-200"
                }`}
              />
            )}
            <StepMarker state={s} index={i + 1} />
            <div className="min-w-0 pt-0.5">
              <p
                className={
                  s === "current"
                    ? "font-semibold text-slate-900"
                    : s === "done"
                      ? "text-slate-700"
                      : "text-slate-500"
                }
              >
                {step.label}
                <span className="sr-only">, {SR_TEXT[s]}</span>
              </p>
              {s === "current" && state.progress && (
                <Progress done={state.progress.done} total={state.progress.total} />
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function StepMarker({ state, index }: { state: StepState; index: number }) {
  if (state === "done") {
    return (
      <span
        aria-hidden="true"
        className="relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-600 text-white"
      >
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-4">
          <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.58l7.3-7.3a1 1 0 0 1 1.4 0Z" />
        </svg>
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
        state === "current"
          ? "bg-white text-accent-700 ring-2 ring-accent-600"
          : "bg-white text-slate-500 ring-1 ring-slate-300"
      }`}
    >
      {index}
    </span>
  );
}

function Progress({ done, total }: { done: number; total: number }) {
  return (
    <div className="mt-2 w-48 max-w-full">
      <div
        role="progressbar"
        aria-label="Подобрано позиций"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-valuetext={`${done} из ${total}`}
        className="h-2 overflow-hidden rounded-full bg-slate-200"
      >
        <div className="h-full rounded-full bg-accent-600" style={{ width: `${(done / total) * 100}%` }} />
      </div>
      <p className="mt-1 text-sm text-slate-600 tabular-nums">
        Подобрано {done} из {total}
      </p>
    </div>
  );
}
