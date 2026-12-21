import { order } from "@/data/order";
import { buildDemoStates, type StepId } from "@/lib/states";
import { computeTotals } from "@/lib/totals";
import { ActionBox, CurrentStatus } from "./CurrentStatus";
import { Header } from "./Header";
import { InvoiceCard } from "./InvoiceCard";
import { Items } from "./Items";
import { OrderDetails } from "./OrderDetails";

const totals = computeTotals(order.items);
const demoStates = buildDemoStates(totals);

export function Cabinet({ stateId }: { stateId: StepId }) {
  const state = demoStates[stateId];
  return (
    <>
      <Header order={order} current={stateId} />
      <main className="container-page">
        <div className="overview">
          <CurrentStatus state={state} />
          <InvoiceCard invoice={order.invoice} state={state} total={totals.pricedKopecks} />
        </div>
        {state.action && <ActionBox key={state.id} {...state.action} />}
        <Items items={order.items} state={state} totals={totals} />
        <OrderDetails payer={order.payer} invoice={order.invoice} state={state} />
        <footer>
          Учебный прототип. Реквизиты вымышлены, счёт не предназначен для оплаты.
        </footer>
      </main>
    </>
  );
}
