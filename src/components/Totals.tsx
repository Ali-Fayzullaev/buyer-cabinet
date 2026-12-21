import { formatRub } from "@/lib/money";
import type { DemoState } from "@/lib/states";

export function Totals({ state, totalKopecks }: { state: DemoState; totalKopecks: number }) {
  return (
    <div className="totals">
      <div><h3>Вся заявка</h3><p>{state.totalsNote}</p></div>
      <div>{state.totalsLabel}<strong>{formatRub(totalKopecks)}</strong></div>
    </div>
  );
}
