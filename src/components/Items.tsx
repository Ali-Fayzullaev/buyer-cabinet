"use client";

import { useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import type { OrderItem } from "@/data/types";
import type { DemoState } from "@/lib/states";
import type { Totals as OrderTotals } from "@/lib/totals";
import { ItemCard } from "./ItemCard";
import { ItemsTable } from "./ItemsTable";
import { Totals } from "./Totals";

type Props = { items: OrderItem[]; state: DemoState; totals: OrderTotals };
type Filter = "all" | OrderItem["status"];

export function Items({ items, state, totals }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const { pendingView } = state;
  const tabs = [
    ["all", "Все", totals.totalCount],
    ["matched", "Подобрано", totals.pricedCount],
    ["pending", { matching: "В подборе", unavailable: "Без предложения", excluded: "Исключено" }[pendingView], totals.pendingItems.length],
  ] as const;
  const search = query.trim().toLowerCase();
  const visibleItems = items.filter((item) =>
    (filter === "all" || item.status === filter) &&
    [item.clientName, item.supplierName, item.supplierSku, String(item.id)]
      .some(value => value?.toLowerCase().includes(search))
  );

  return (
    <section aria-labelledby="items-heading" className="panel items">
      <div className="items-toolbar">
        <h2 id="items-heading">Состав заявки</h2>
        <div className="filters" role="group" aria-label="Фильтр по статусу">
          {tabs.map(([key, label, count]) => (
            <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {label} <span>{count}</span>
            </button>
          ))}
        </div>
        <div className="search">
          <Search size={17} />
          <input value={query} onChange={event => setQuery(event.target.value)}
            placeholder="Поиск по позициям" aria-label="Поиск по названию, номеру или артикулу"
            onKeyDown={event => { if (event.key === "Escape") setQuery(""); }} />
          {query && <button aria-label="Очистить поиск" onClick={() => setQuery("")}><X size={16} /></button>}
        </div>
      </div>
      <span className="sr-only" role="status">Показано позиций: {visibleItems.length}</span>
      <ItemsTable items={items} visible={new Set(visibleItems)} pendingView={pendingView} />
      {visibleItems.length ? (
        <div className="mobile-items">
          {visibleItems.map(item => <ItemCard key={item.id} item={item} pendingView={pendingView} />)}
        </div>
      ) : (
        <div className="empty">
          <SearchX size={30} />
          <h3>Ничего не найдено</h3>
          <button className="btn" onClick={() => { setFilter("all"); setQuery(""); }}>
            Сбросить поиск и фильтр
          </button>
        </div>
      )}
      <Totals state={state} totalKopecks={totals.pricedKopecks} />
    </section>
  );
}
