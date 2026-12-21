const wholeRubles = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const withKopecks = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Копейки → строка в рублях: 13178600 → «131 786 ₽».
 * Копейки показываем, только если они есть: 12345 → «123,45 ₽».
 */
export function formatRub(kopecks: number): string {
  if (!Number.isInteger(kopecks)) {
    throw new Error(`Сумма в копейках должна быть целой: ${kopecks}`);
  }
  return kopecks % 100 === 0
    ? wholeRubles.format(kopecks / 100)
    : withKopecks.format(kopecks / 100);
}

/** Сумма по строке в копейках: количество × цена. Считаем в целых, без float-ошибок. */
export function lineTotal(quantity: number, unitPriceKopecks: number): number {
  return quantity * unitPriceKopecks;
}
