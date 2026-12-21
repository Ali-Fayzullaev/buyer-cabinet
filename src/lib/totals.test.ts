import { describe, expect, it } from "vitest";
import raw from "@/data/order.json";
import { order, parseOrder } from "@/data/order";
import { lineTotal } from "./money";
import { computeTotals, isMatched } from "./totals";

describe("данные заявки", () => {
  it("lineTotal = quantity × unitPrice во всех подобранных строках", () => {
    const matched = order.items.filter(isMatched);
    expect(matched).toHaveLength(9);
    for (const item of matched) {
      expect(item.lineTotalKopecks, `позиция ${item.id}`).toBe(
        lineTotal(item.quantity, item.unitPriceKopecks),
      );
    }
  });

  it("счётчики совпадают с позициями", () => {
    const t = computeTotals(order.items);
    expect(t.pricedCount).toBe(order.processedCount);
    expect(t.totalCount).toBe(order.totalCount);
  });
});

describe("computeTotals", () => {
  const t = computeTotals(order.items);

  it("итог из строк равен 13 178 600 коп. и совпадает с totalKopecks", () => {
    expect(t.pricedKopecks).toBe(13178600);
    expect(t.pricedKopecks).toBe(order.totalKopecks);
  });

  it("позиция без предложения не входит в итог и не превращается в 0", () => {
    expect(t.pendingItems.map((i) => i.id)).toEqual([10]);
    const pending = t.pendingItems[0];
    expect(pending.unitPriceKopecks).toBeNull();
    expect(pending.lineTotalKopecks).toBeNull();
    expect(pending.supplierName).toBeNull();
    expect(pending.shippingEta).toBeNull();
    expect(t.pricedCount).toBe(9); // 9, а не 10: pending не учитывается как строка за 0 ₽
  });

  it("подобранная позиция меняет итог, ещё одна pending — нет", () => {
    const [first] = order.items.filter(isMatched);
    expect(computeTotals([...order.items, { ...first, id: 11 }]).pricedKopecks).toBe(
      13178600 + first.lineTotalKopecks,
    );
    const extraPending = { ...t.pendingItems[0], id: 12 };
    const withPending = computeTotals([...order.items, extraPending]);
    expect(withPending.pricedKopecks).toBe(13178600);
    expect(withPending.pricedCount).toBe(9);
  });
});

describe("parseOrder", () => {
  it("отклоняет pending-позицию с ценой", () => {
    const broken = structuredClone(raw) as { items: Record<string, unknown>[] };
    broken.items[9].unitPriceKopecks = 0;
    expect(() => parseOrder(broken)).toThrow(/unitPriceKopecks/);
  });

  it("отклоняет подобранную позицию без цены", () => {
    const broken = structuredClone(raw) as { items: Record<string, unknown>[] };
    broken.items[0].unitPriceKopecks = null;
    expect(() => parseOrder(broken)).toThrow(/unitPriceKopecks/);
  });
});
