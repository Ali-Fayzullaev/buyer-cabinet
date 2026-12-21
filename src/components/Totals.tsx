import type { DemoState } from "@/lib/states";

export function Totals({ state }: { state: DemoState }) {
  if (state.amount === null) {
    return <div className="totals"><h3>{state.totalsLabel}</h3></div>;
  }
  return (
    <div className="totals">
      <div><h3>Вся заявка</h3><p>{state.totalsNote}</p></div>
      <div>{state.totalsLabel}<strong>{state.amount}</strong></div>
    </div>
  );
}
