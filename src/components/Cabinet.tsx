import { order } from "@/data/order";
import { buildDemoStates, type StepId } from "@/lib/states";
import { computeTotals } from "@/lib/totals";
import { CurrentStatus } from "./CurrentStatus";
import { DemoSwitcher } from "./DemoSwitcher";
import { Header } from "./Header";
import { InvoiceCard } from "./InvoiceCard";
import { ItemCard } from "./ItemCard";
import { ItemsTable } from "./ItemsTable";
import { PayerDetails } from "./PayerDetails";
import { Totals } from "./Totals";

const totals = computeTotals(order.items);
const demoStates = buildDemoStates(totals);

/** Страница заявки в заданном состоянии. Данные одни и те же, меняется только статус. */
export function Cabinet({ stateId }: { stateId: StepId }) {
  const state = demoStates[stateId];
  return (
    <>
      <DemoSwitcher current={stateId} />
      <main className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:space-y-6 sm:py-8">
        <Header
          orderNumber={order.number}
          state={state}
          totalKopecks={totals.pricedKopecks}
          invoice={order.invoice}
        />

        <CurrentStatus state={state} />

        <section
          aria-labelledby="items-heading"
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
        >
          <h2 id="items-heading" className="text-lg font-semibold">
            Позиции{" "}
            <span className="font-normal text-slate-600 tabular-nums">
              ·{" "}
              {state.pendingView === "excluded"
                ? `в заказе ${totals.pricedCount} из ${totals.totalCount} запрошенных`
                : `подобрано ${totals.pricedCount} из ${totals.totalCount}`}
            </span>
          </h2>

          <div className="mt-4 hidden sm:block">
            <ItemsTable items={order.items} pendingView={state.pendingView} />
          </div>
          <div className="mt-4 space-y-3 sm:hidden">
            {order.items.map((item) => (
              <ItemCard key={item.id} item={item} pendingView={state.pendingView} />
            ))}
          </div>

          <div className="mt-4">
            <Totals state={state} totalKopecks={totals.pricedKopecks} />
          </div>
        </section>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <PayerDetails payer={order.payer} />
          <InvoiceCard invoice={order.invoice} state={state} />
        </div>

        <footer className="pb-6 text-center text-xs text-slate-500">
          Учебный прототип. Все реквизиты и документы вымышленные.
        </footer>
      </main>
    </>
  );
}
