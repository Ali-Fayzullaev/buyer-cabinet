import type { Payer } from "@/data/types";

export function PayerDetails({ payer }: { payer: Payer }) {
  const rows: [string, string][] = [
    ["Название", payer.name],
    ["ИНН", payer.inn],
    ["КПП", payer.kpp],
    ["Адрес", payer.address],
    ["Email", payer.email],
  ];
  return (
    <section
      aria-labelledby="payer-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 id="payer-heading" className="text-lg font-semibold">
          Плательщик
        </h2>
        {payer.isFictional && (
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-300">
            учебные данные
          </span>
        )}
      </div>
      <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-slate-600">{label}</dt>
            <dd className="break-words text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-slate-600">{payer.note}</p>
    </section>
  );
}
