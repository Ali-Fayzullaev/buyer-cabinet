/** Подобранная позиция: есть предложение поставщика, цена и срок. */
export type MatchedItem = {
  id: number;
  clientName: string;
  supplierName: string;
  supplierSku: string;
  quantity: number;
  unit: string;
  unitPriceKopecks: number;
  lineTotalKopecks: number;
  shippingEta: string;
  status: "matched";
};

/** Позиция без предложения: всё, что зависит от поставщика, равно null. */
export type PendingItem = {
  id: number;
  clientName: string;
  supplierName: null;
  supplierSku: null;
  quantity: number;
  unit: string;
  unitPriceKopecks: null;
  lineTotalKopecks: null;
  shippingEta: null;
  status: "pending";
};

export type OrderItem = MatchedItem | PendingItem;

export type Payer = {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
};

export type Invoice = {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
};

export type Order = {
  number: string;
  paymentStatus: "unpaid" | "paid";
  processedCount: number;
  totalCount: number;
  currency: "RUB";
  totalKopecks: number;
  payer: Payer;
  invoice: Invoice;
  items: OrderItem[];
  processingNote: string;
};
