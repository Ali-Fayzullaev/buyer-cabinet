"use client";

import type { Ref } from "react";
import { Search, SearchX, X } from "lucide-react";
import type { OrderItem } from "@/data/types";
import type { DemoState } from "@/lib/states";
import { ItemCard } from "./ItemCard";
import { ItemsTable } from "./ItemsTable";
import { Totals } from "./Totals";

export type ItemSearch = { filter: "all" | OrderItem["status"]; query: string };
type Props = {
  ref: Ref<HTMLElement>;
  state: DemoState;
  search: ItemSearch;
  onSearch: (value: ItemSearch) => void;
};

export function Items({ ref, state, search: { filter, query }, onSearch }: Props) {
  const setQuery = (value: string) => onSearch({ filter, query: value });
  const { pendingView, items, totals } = state;
  const tabs = [
    ["all", "Все", totals.totalCount],
    ["matched", "Подобрано", totals.pricedCount],
    ["pending", { received: "В подборе", matching: "В подборе", unavailable: "Без предложения", excluded: "Исключено" }[pendingView], totals.pendingItems.length],
  ] as const;
  const search = query.trim().toLowerCase();
  const visibleItems = items.filter((item) =>
    (filter === "all" || item.status === filter) &&
    [item.clientName, item.supplierName, item.supplierSku, String(item.id)]
      .some(value => value?.toLowerCase().includes(search))
  );

  return (
    <section ref={ref} tabIndex={-1} id="items" aria-labelledby="items-heading" className="panel items">
      <div className="items-toolbar">
        <h2 id="items-heading">Состав заявки</h2>
        <div className="filters" role="group" aria-label="Фильтр по статусу">
          {tabs.map(([key, label, count]) => (
            <button key={key} disabled={!count} aria-pressed={filter === key} onClick={() => onSearch({ filter: key, query })}>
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
      <ItemsTable key={filter} items={items} visible={new Set(visibleItems)} pendingView={pendingView} />
      {visibleItems.length ? (
        <div className="mobile-items" key={filter + "-mobile"}>
          {visibleItems.map(item => <ItemCard key={item.id} item={item} pendingView={pendingView} />)}
        </div>
      ) : (
        <div className="empty">
          <SearchX size={30} />
          <h3>Ничего не найдено</h3>
          <button className="btn" onClick={() => onSearch({ filter: "all", query: "" })}>
            Сбросить поиск и фильтр
          </button>
        </div>
      )}
      <Totals state={state} />
    </section>
  );
}
