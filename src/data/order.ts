import raw from "./order.json";
import type { Invoice, Order, OrderItem, Payer } from "./types";

type Obj = Record<string, unknown>;

function fail(path: string, expected: string): never {
  throw new Error(`order.json: поле ${path} должно быть ${expected}`);
}

function obj(v: unknown, path: string): Obj {
  if (typeof v !== "object" || v === null || Array.isArray(v)) fail(path, "объектом");
  return v as Obj;
}

function str(o: Obj, key: string, path: string): string {
  const v = o[key];
  if (typeof v !== "string") fail(`${path}.${key}`, "строкой");
  return v;
}

function int(o: Obj, key: string, path: string): number {
  const v = o[key];
  if (typeof v !== "number" || !Number.isInteger(v) || v < 0) {
    fail(`${path}.${key}`, "целым неотрицательным числом");
  }
  return v;
}

function bool(o: Obj, key: string, path: string): boolean {
  const v = o[key];
  if (typeof v !== "boolean") fail(`${path}.${key}`, "boolean");
  return v;
}

function isNull(o: Obj, key: string, path: string): null {
  if (o[key] !== null) fail(`${path}.${key}`, "null у позиции без предложения");
  return null;
}

function parseItem(v: unknown, i: number): OrderItem {
  const path = `items[${i}]`;
  const o = obj(v, path);
  const base = {
    id: int(o, "id", path),
    clientName: str(o, "clientName", path),
    quantity: int(o, "quantity", path),
    unit: str(o, "unit", path),
  };
  if (o.status === "matched") {
    return {
      ...base,
      supplierName: str(o, "supplierName", path),
      supplierSku: str(o, "supplierSku", path),
      unitPriceKopecks: int(o, "unitPriceKopecks", path),
      lineTotalKopecks: int(o, "lineTotalKopecks", path),
      shippingEta: str(o, "shippingEta", path),
      status: "matched",
    };
  }
  if (o.status === "pending") {
    return {
      ...base,
      supplierName: isNull(o, "supplierName", path),
      supplierSku: isNull(o, "supplierSku", path),
      unitPriceKopecks: isNull(o, "unitPriceKopecks", path),
      lineTotalKopecks: isNull(o, "lineTotalKopecks", path),
      shippingEta: isNull(o, "shippingEta", path),
      status: "pending",
    };
  }
  return fail(`${path}.status`, '"matched" или "pending"');
}

function parsePayer(v: unknown): Payer {
  const o = obj(v, "payer");
  return {
    name: str(o, "name", "payer"),
    inn: str(o, "inn", "payer"),
    kpp: str(o, "kpp", "payer"),
    address: str(o, "address", "payer"),
    email: str(o, "email", "payer"),
    isFictional: bool(o, "isFictional", "payer"),
    note: str(o, "note", "payer"),
  };
}

function parseInvoice(v: unknown): Invoice {
  const o = obj(v, "invoice");
  return {
    number: str(o, "number", "invoice"),
    filename: str(o, "filename", "invoice"),
    url: str(o, "url", "invoice"),
    isTraining: bool(o, "isTraining", "invoice"),
    note: str(o, "note", "invoice"),
  };
}

/** Проверяет сырой JSON и возвращает строго типизированную заявку. */
export function parseOrder(input: unknown): Order {
  const o = obj(input, "(корень)");
  const paymentStatus = o.paymentStatus;
  if (paymentStatus !== "unpaid" && paymentStatus !== "paid") {
    fail("paymentStatus", '"unpaid" или "paid"');
  }
  if (o.currency !== "RUB") fail("currency", '"RUB"');
  if (!Array.isArray(o.items)) fail("items", "массивом");
  return {
    number: str(o, "number", ""),
    paymentStatus,
    processedCount: int(o, "processedCount", ""),
    totalCount: int(o, "totalCount", ""),
    currency: "RUB",
    totalKopecks: int(o, "totalKopecks", ""),
    payer: parsePayer(o.payer),
    invoice: parseInvoice(o.invoice),
    items: o.items.map(parseItem),
    processingNote: str(o, "processingNote", ""),
  };
}

/** Заявка из учебных данных (src/data/order.json — копия materials/order.json). */
export const order: Order = parseOrder(raw);
