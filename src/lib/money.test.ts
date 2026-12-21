import { describe, expect, it } from "vitest";
import { formatRub, lineTotal } from "./money";

// Intl ставит неразрывные пробелы; приводим к обычным для сравнения.
const plain = (s: string) => s.replace(/[\u00A0\u202F]/g, " ");

describe("formatRub", () => {
  it("форматирует итог 13 178 600 коп. как «131 786 ₽»", () => {
    expect(plain(formatRub(13178600))).toBe("131 786 ₽");
  });

  it("не показывает «,00» у целых рублей", () => {
    expect(plain(formatRub(203800))).toBe("2 038 ₽");
  });

  it("показывает копейки, когда они есть", () => {
    expect(plain(formatRub(12345))).toBe("123,45 ₽");
  });

  it("отказывается от нецелых копеек", () => {
    expect(() => formatRub(1.5)).toThrow();
  });
});

describe("lineTotal", () => {
  it("умножает количество на цену в копейках", () => {
    expect(lineTotal(8, 203800)).toBe(1630400);
  });
});
