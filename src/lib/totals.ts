import type { MatchedItem, OrderItem, PendingItem } from "@/data/types";
import { lineTotal } from "./money";

export type Totals = {
  /** Сумма по подобранным позициям, коп. Позиции без предложения не входят. */
  pricedKopecks: number;
  pricedCount: number;
  totalCount: number;
  pendingItems: PendingItem[];
};

export function isMatched(item: OrderItem): item is MatchedItem {
  return item.status === "matched";
}

/** Итог считается из строк (quantity × unitPrice), а не берётся из totalKopecks. */
export function computeTotals(items: OrderItem[]): Totals {
  const matched = items.filter(isMatched);
  return {
    pricedKopecks: matched.reduce(
      (sum, item) => sum + lineTotal(item.quantity, item.unitPriceKopecks),
      0,
    ),
    pricedCount: matched.length,
    totalCount: items.length,
    pendingItems: items.filter((item): item is PendingItem => item.status === "pending"),
  };
}
