import type { Payer } from "@/data/types";

export function PayerDetails({ payer }: { payer: Payer }) {
  const rows = [
    ["Название", payer.name],
    ["ИНН", payer.inn],
    ["КПП", payer.kpp],
    ["Адрес", payer.address],
    ["Email", payer.email],
  ];
  return (
    <>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p>{payer.note}</p>
    </>
  );
}
