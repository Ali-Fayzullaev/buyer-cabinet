import { formatRub } from "@/lib/money";
import type { DemoState } from "@/lib/states";

export function Totals({ state, totalKopecks }: { state: DemoState; totalKopecks: number }) {
  return (
    <div className="flex flex-col gap-1 border-t border-slate-200 pt-4 sm:items-end sm:text-right">
      <p className="text-base sm:text-lg">
        {state.totalsLabel}:{" "}
        <span className="font-semibold tabular-nums whitespace-nowrap">{formatRub(totalKopecks)}</span>
      </p>
      <p className="max-w-xl text-sm text-slate-600">{state.totalsNote}</p>
    </div>
  );
}
