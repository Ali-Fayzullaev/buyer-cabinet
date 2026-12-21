import { describe, expect, it } from "vitest";
import { order } from "@/data/order";
import {
  buildDemoStates,
  DEFAULT_STEP,
  parseStateParam,
  paymentStages,
  PENDING_VIEW_TEXT,
  PROCESSING_STEPS,
  STEP_IDS,
  stepStates,
} from "./states";

const states = buildDemoStates(order.items);
const plain = (s: string) => s.replace(/[\u00A0\u202F]/g, " ");

describe("демо-состояния", () => {
  it("есть состояние для каждого шага обработки", () => {
    expect(Object.keys(states).sort()).toEqual([...STEP_IDS].sort());
    expect(STEP_IDS).toHaveLength(6);
  });

  it.each(STEP_IDS)("%s: есть заголовок, описание, «что дальше» и тексты итога", (id) => {
    const s = states[id];
    expect(s.id).toBe(id);
    for (const text of [s.title, s.description, s.next, s.paymentNote, s.invoiceNote, s.totalsLabel, s.totalsNote]) {
      expect(text.trim().length).toBeGreaterThan(0);
    }
    if (s.action) {
      expect(s.action.text.trim()).not.toBe("");
      expect(s.action.buttons.length).toBeGreaterThan(0);
    }
  });

  it("заголовок совпадает с названием шага в степпере", () => {
    for (const step of PROCESSING_STEPS) expect(states[step.id].title).toBe(step.label);
  });

  it("по умолчанию — «Подбираем товары, 9 из 10», не оплачено, счёт предварительный", () => {
    const s = states[DEFAULT_STEP];
    expect(DEFAULT_STEP).toBe("matching");
    expect(s.progress).toEqual({ done: 9, total: 10 });
    expect(s.payment).toBe("unpaid");
    expect(s.invoice).toBe("preliminary");
    expect(s.pendingView).toBe("matching");
    expect(s.totalsLabel).toBe("Итого по 9 из 10 позиций");
    expect(s.totalsNote).toBe(
      "Сумма может измениться после подбора позиции 10. Мы пришлём обновлённое предложение, оплачивать заранее не нужно.",
    );
  });

  it("при получении заявки все исходные позиции и количества сохранены без предложений", () => {
    const { items, totals, pendingView } = states.received;
    expect(items).toHaveLength(10);
    expect(totals.pricedCount).toBe(0);
    expect(totals.pendingItems).toHaveLength(10);
    expect(PENDING_VIEW_TEXT[pendingView]).toMatchObject({ badge: "Подбираем", price: "уточним" });
    expect(items).toEqual(order.items.map(({ id, clientName, quantity, unit }) => ({
      id, clientName, quantity, unit,
      status: "pending",
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
    })));
  });

  it("на шаге «Заявка получена» нет счёта, прогресса и денежного итога", () => {
    const state = states.received;
    expect(state.invoice).toBe("none");
    expect(state.payment).toBe("invoice_pending");
    expect(state.amount).toBeNull();
    expect(state.progress).toBeUndefined();
    expect(state.totalsLabel).toBe("Сумма появится после подбора товаров");
  });

  it("с этапа подбора первой идёт позиция без предложения, сумма рассчитана по девяти остальным", () => {
    for (const id of STEP_IDS.slice(1)) {
      const state = states[id];
      expect(state.items[0]).toMatchObject({ id: 10, status: "pending" });
      expect(state.totals.pricedCount).toBe(9);
      expect(plain(state.amount!)).toBe("131 786 ₽");
    }
  });

  it("действие нужно только на шагах решения и оплаты", () => {
    const withAction = STEP_IDS.filter((id) => states[id].action);
    expect(withAction).toEqual(["decision", "approved"]);
  });

  it("решение возвращает к подбору или открывает окончательный счёт", () => {
    expect(states.decision.action?.buttons).toEqual([
      { label: "Согласовать без позиции 10", target: "approved" },
      { label: "Подождать", target: "matching" },
    ]);
    expect(states.approved.invoice).toBe("final");
    expect(states.matching.invoice).toBe("preliminary");
  });

  it("сообщение об оплате не подтверждает поступление денег", () => {
    expect(states.approved.action?.buttons[0].target).toBe("report");
    expect(states.approved.payment).toBe("awaiting");
    expect(states.assembling.payment).toBe("paid");
  });

  it("позиция 10: «Не удалось подобрать» на шаге 3, «Исключена» на шагах 4–6", () => {
    expect(states.decision.pendingView).toBe("unavailable");
    for (const id of ["approved", "assembling", "shipped"] as const) {
      expect(states[id].pendingView).toBe("excluded");
    }
  });

  it("сумма в текстах — 131 786 ₽", () => {
    expect(plain(states.decision.totalsNote)).toContain("131 786 ₽");
    expect(plain(states.approved.paymentNote)).toContain("131 786 ₽");
  });
});

describe("степпер и оплата", () => {
  it("stepStates: пройдено / сейчас / дальше", () => {
    expect(stepStates("matching")).toEqual(["done", "current", "upcoming", "upcoming", "upcoming", "upcoming"]);
    expect(stepStates("shipped").at(-1)).toBe("current");
  });

  it("paymentStages: «Не оплачено» — счёт есть, но оплаты ещё не ждём", () => {
    expect(paymentStages("unpaid")).toEqual(["done", "upcoming", "upcoming"]);
    expect(paymentStages("awaiting")).toEqual(["done", "current", "upcoming"]);
  });

  it("parseStateParam: неизвестное значение → состояние по умолчанию", () => {
    expect(parseStateParam("decision")).toBe("decision");
    expect(parseStateParam("nope")).toBe("matching");
    expect(parseStateParam(null)).toBe("matching");
  });
});

describe("позиция без предложения", () => {
  it.each(Object.entries(PENDING_VIEW_TEXT))("%s: без «0 ₽», сумм и голого прочерка", (_, t) => {
    for (const text of [t.badge, t.hint, t.price]) {
      expect(text).not.toMatch(/\d\s*₽/);
      expect(text.trim()).not.toMatch(/^[—–-]$/);
      expect(text.trim()).not.toBe("");
    }
  });
});
