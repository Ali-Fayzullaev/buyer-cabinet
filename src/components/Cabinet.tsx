"use client";

import { useRef, useState } from "react";
import { order } from "@/data/order";
import { buildDemoStates, type StepId } from "@/lib/states";
import { computeTotals } from "@/lib/totals";
import { ActionBox, CurrentStatus } from "./CurrentStatus";
import { Header } from "./Header";
import { InvoiceCard } from "./InvoiceCard";
import { Items, type ItemSearch } from "./Items";
import { OrderDetails } from "./OrderDetails";

const totals = computeTotals(order.items);
const demoStates = buildDemoStates(totals);
// Позиции без предложения идут первыми, номера строк исходной заявки сохраняются.
const displayItems = [...totals.pendingItems, ...order.items.filter(item => item.status === "matched")];

export function Cabinet({ stateId }: { stateId: StepId }) {
  const state = demoStates[stateId];
  const [search, setSearch] = useState<ItemSearch>({ filter: "all", query: "" });
  const itemsRef = useRef<HTMLElement>(null);

  function showPending() {
    setSearch({ filter: "pending", query: "" });
    itemsRef.current?.focus({ preventScroll: true });
    itemsRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <Header order={order} current={stateId} />
      <main className="container-page">
        <span className="sr-only" role="status">{state.title}. {state.next}</span>
        <div className="overview">
          <CurrentStatus state={state} onPending={showPending} />
          <InvoiceCard invoice={order.invoice} state={state} total={totals.pricedKopecks} />
        </div>
        {state.action && <ActionBox key={state.id} {...state.action} />}
        <Items ref={itemsRef} items={displayItems} state={state} totals={totals}
          search={search} onSearch={setSearch} />
        <OrderDetails payer={order.payer} invoice={order.invoice} state={state} />
        <footer>
          Учебный прототип. Реквизиты вымышлены, счёт не предназначен для оплаты.
        </footer>
      </main>
    </>
  );
}
