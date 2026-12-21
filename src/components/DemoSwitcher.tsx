import Link from "next/link";
import { PROCESSING_STEPS, type StepId } from "@/lib/states";

/** Панель для проверяющего: не часть кабинета, состояние хранится в ?state=... */
export function DemoSwitcher({ current }: { current: StepId }) {
  return (
    <nav
      aria-label="Демо: состояние заявки"
      className="border-b border-dashed border-slate-400 bg-slate-800 text-slate-100"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
        <p className="shrink-0 text-xs font-semibold tracking-wide uppercase text-slate-300">
          Демо: состояние заявки
        </p>
        <ul className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:pb-0">
          {PROCESSING_STEPS.map((step, i) => {
            const active = step.id === current;
            return (
              <li key={step.id} className="shrink-0">
                <Link
                  href={`?state=${step.id}`}
                  scroll={false}
                  aria-current={active ? "page" : undefined}
                  className={`inline-block rounded-md px-2.5 py-1.5 text-xs whitespace-nowrap ${
                    active
                      ? "bg-white font-semibold text-slate-900"
                      : "bg-slate-700 text-slate-100 hover:bg-slate-600"
                  }`}
                >
                  {i + 1}. {step.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
