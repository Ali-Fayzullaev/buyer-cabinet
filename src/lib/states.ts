import type { OrderItem, PendingItem } from "@/data/types";
import { formatRub } from "./money";
import { computeTotals, isMatched } from "./totals";

/* ---------- Обработка заявки ---------- */

export const PROCESSING_STEPS = [
  { id: "received", label: "Заявка получена" },
  { id: "matching", label: "Подбираем товары" },
  { id: "decision", label: "Нужно ваше решение" },
  { id: "approved", label: "Согласовано, ждём оплату" },
  { id: "assembling", label: "Комплектуем заказ" },
  { id: "shipped", label: "Отгружено" },
] as const;

export type StepId = (typeof PROCESSING_STEPS)[number]["id"];
export type StepState = "done" | "current" | "upcoming";

export const STEP_IDS: readonly StepId[] = PROCESSING_STEPS.map((s) => s.id);

/** Шаг по умолчанию соответствует данным: подобрано 9 из 10. */
export const DEFAULT_STEP: StepId = "matching";

export function stepIndex(id: StepId): number {
  return STEP_IDS.indexOf(id);
}

/** Состояние каждого шага степпера: пройден, текущий или будущий. */
export function stepStates(current: StepId): StepState[] {
  const ci = stepIndex(current);
  return STEP_IDS.map((_, i) => (i < ci ? "done" : i === ci ? "current" : "upcoming"));
}

/** ?state=... → шаг. Неизвестное или пустое значение даёт состояние по умолчанию. */
export function parseStateParam(value: string | null | undefined): StepId {
  return STEP_IDS.find((id) => id === value) ?? DEFAULT_STEP;
}

/* ---------- Оплата (отдельная линия) ---------- */

export type PaymentStatusId = "invoice_pending" | "unpaid" | "awaiting" | "paid";

export const PAYMENT_STAGES = ["Счёт ещё не готов", "Ожидает оплаты", "Оплачено"] as const;

/** Подпись пройденного этапа: «✓ Счёт ещё не готов» читалось бы наоборот. */
export const PAYMENT_STAGES_DONE = ["Счёт выставлен", "Ожидает оплаты", "Оплачено"] as const;

export const PAYMENT_LABELS: Record<PaymentStatusId, string> = {
  invoice_pending: "Счёт ещё не готов",
  unpaid: "Не оплачено",
  awaiting: "Ожидает оплаты",
  paid: "Оплачено",
};

/**
 * Состояние этапов линии оплаты. «Не оплачено» — счёт уже есть (первый этап пройден),
 * но он предварительный, поэтому «Ожидает оплаты» ещё не наступило.
 */
export function paymentStages(status: PaymentStatusId): StepState[] {
  switch (status) {
    case "invoice_pending":
      return ["current", "upcoming", "upcoming"];
    case "unpaid":
      return ["done", "upcoming", "upcoming"];
    case "awaiting":
      return ["done", "current", "upcoming"];
    case "paid":
      return ["done", "done", "done"];
  }
}

/* ---------- Демо-состояния ---------- */

/** Как показывать позицию без предложения на данном шаге. */
export type PendingView = "received" | "matching" | "unavailable" | "excluded";

/** none — счёта нет; preliminary — на подобранные позиции; final — окончательный. */
export type InvoiceAvailability = "none" | "preliminary" | "final";

export type DemoState = ReturnType<typeof orderSnapshot> & {
  id: StepId;
  /** Короткий заголовок. */
  title: string;
  /** Одна фраза: что происходит. */
  description: string;
  /** Блок «Что дальше». */
  next: string;
  /** Блок «Нужно ваше действие», если оно требуется. */
  action?: { text: string; buttons: { label: string; target: StepId | "report" }[] };
  /** Прогресс подбора (только на шаге подбора). */
  progress?: { done: number; total: number };
  payment: PaymentStatusId;
  paymentNote: string;
  invoice: InvoiceAvailability;
  invoiceNote: string;
  pendingView: PendingView;
  totalsLabel: string;
  totalsNote: string;
};

/** «позиция 10» в нужном падеже; для нескольких — «позиции 10, 11». */
function positions(ids: number[], form: "nom" | "gen" | "acc"): string {
  if (ids.length !== 1) return `${form === "gen" ? "позиций" : "позиции"} ${ids.join(", ")}`;
  const word = { nom: "позиция", gen: "позиции", acc: "позицию" }[form];
  return `${word} ${ids[0]}`;
}

function orderSnapshot(items: OrderItem[]) {
  const totals = computeTotals(items);
  return {
    items: [...totals.pendingItems, ...items.filter(isMatched)],
    totals,
    amount: totals.pricedCount ? formatRub(totals.pricedKopecks) : null,
  };
}

/** До начала подбора доступны только исходные данные покупателя. */
function requestedItem({ id, clientName, quantity, unit }: OrderItem): PendingItem {
  return {
    id, clientName, quantity, unit,
    status: "pending",
    supplierName: null,
    supplierSku: null,
    unitPriceKopecks: null,
    lineTotalKopecks: null,
    shippingEta: null,
  };
}

export function buildDemoStates(items: OrderItem[]): Record<StepId, DemoState> {
  const offer = orderSnapshot(items);
  const { totals } = offer;
  const { pricedCount, totalCount } = totals;
  const ids = totals.pendingItems.map((i) => i.id);
  const pending = positions(ids, "gen"); // «позиции 10»
  const pendingNom = positions(ids, "nom"); // «позиция 10»
  const sum = formatRub(totals.pricedKopecks);
  const partialLabel = `Итого по ${pricedCount} из ${totalCount} позиций`;
  const finalLabel = `Итого по ${pricedCount} позициям`;

  return {
    received: {
      ...orderSnapshot(items.map(requestedItem)),
      id: "received",
      title: "Заявка получена",
      description: `Мы получили вашу заявку из ${totalCount} позиций и передали её менеджеру.`,
      next: "Подберём товары у поставщиков и пришлём предложение со счётом.",
      payment: "invoice_pending",
      paymentNote: "Пока от вас ничего не требуется.",
      invoice: "none",
      invoiceNote: "Счёт появится, когда мы подберём товары.",
      pendingView: "received",
      totalsLabel: "Сумма появится после подбора товаров",
      totalsNote: "Цены и сроки отгрузки уточняем у поставщиков.",
    },
    matching: {
      ...offer,
      id: "matching",
      title: "Подбираем товары",
      description: `Ищем предложение по ${pending.replace(" ", "\u00a0")}.`,
      next: "Когда закончим подбор, пришлём обновлённый счёт.",
      progress: { done: pricedCount, total: totalCount },
      payment: "unpaid",
      paymentNote: "Сумма может измениться. Оплачивать пока не нужно.",
      invoice: "preliminary",
      invoiceNote: `Счёт на ${pricedCount} подобранных позиций. Может быть перевыставлен после подбора ${pending}.`,
      pendingView: "matching",
      totalsLabel: partialLabel,
      totalsNote: `Сумма может измениться после подбора ${pending}. Мы пришлём обновлённое предложение, оплачивать заранее не нужно.`,
    },
    decision: {
      ...offer,
      id: "decision",
      title: "Нужно ваше решение",
      description: `Подбор закончен: по ${pending} не нашли подходящего предложения.`,
      next: "После вашего решения выставим окончательный счёт.",
      action: {
        text: `Согласуйте заказ без ${pending} — или подождите, и мы продолжим поиск.`,
        buttons: [
          { label: `Согласовать без ${pending}`, target: "approved" },
          { label: "Подождать", target: "matching" },
        ],
      },
      payment: "unpaid",
      paymentNote: "Оплачивать пока не нужно: сначала ваше решение.",
      invoice: "preliminary",
      invoiceNote: `Счёт на ${pricedCount} подобранных позиций. Если согласуете без ${pending}, он станет окончательным.`,
      pendingView: "unavailable",
      totalsLabel: partialLabel,
      totalsNote: `Если согласуете заказ без ${pending}, итог останется ${sum}.`,
    },
    approved: {
      ...offer,
      id: "approved",
      title: "Согласовано, ждём оплату",
      description: `Вы согласовали заказ из ${pricedCount} позиций, счёт выставлен.`,
      next: "Как только оплата поступит, начнём комплектовать заказ.",
      action: {
        text: "Если уже оплатили счёт, сообщите нам об этом. В демо используется учебный PDF, переводить деньги не нужно.",
        buttons: [{ label: "Сообщить об оплате", target: "report" }],
      },
      payment: "awaiting",
      paymentNote: `К оплате ${sum}.`,
      invoice: "final",
      invoiceNote: `Окончательный счёт на ${pricedCount} позиций.`,
      pendingView: "excluded",
      totalsLabel: finalLabel,
      totalsNote: `${capitalize(pendingNom)} исключена по вашему согласованию. Сумма окончательная и совпадает со счётом.`,
    },
    assembling: {
      ...offer,
      id: "assembling",
      title: "Комплектуем заказ",
      description: "Оплата получена, собираем товары к отгрузке.",
      next: "Отгрузим в сроки, указанные у каждой позиции, и сообщим об отгрузке.",
      payment: "paid",
      paymentNote: `Оплачено ${sum}.`,
      invoice: "final",
      invoiceNote: `Окончательный счёт на ${pricedCount} позиций, оплачен.`,
      pendingView: "excluded",
      totalsLabel: finalLabel,
      totalsNote: `${capitalize(pendingNom)} исключена по вашему согласованию.`,
    },
    shipped: {
      ...offer,
      id: "shipped",
      title: "Отгружено",
      description: "Заказ отгружен и передан в доставку.",
      next: "Проверьте товар при получении. Если что-то не так, напишите нам.",
      payment: "paid",
      paymentNote: `Оплачено ${sum}.`,
      invoice: "final",
      invoiceNote: `Окончательный счёт на ${pricedCount} позиций, оплачен.`,
      pendingView: "excluded",
      totalsLabel: finalLabel,
      totalsNote: `${capitalize(pendingNom)} исключена по вашему согласованию.`,
    },
  };
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ---------- Отображение позиции без предложения ---------- */

/**
 * badge — статус позиции; hint — пояснение под бейджем;
 * price — что стоит вместо цены, суммы и срока (никогда не «0 ₽» и не голый прочерк).
 */
export const PENDING_VIEW_TEXT: Record<PendingView, { badge: string; hint: string; price: string }> = {
  received: {
    badge: "Подбираем",
    hint: "Запрос передан менеджеру",
    price: "уточним",
  },
  matching: {
    badge: "Подбираем",
    hint: "Ищем предложение у поставщиков",
    price: "уточняется",
  },
  unavailable: {
    badge: "Не удалось подобрать",
    hint: "Подходящего предложения у поставщиков нет",
    price: "Цены нет — в итог не входит",
  },
  excluded: {
    badge: "Исключена по вашему согласованию",
    hint: "Предложения не нашлось, заказ согласован без этой позиции",
    price: "Не входит в заказ и счёт",
  },
};
