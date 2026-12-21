import type { OrderItem } from "@/data/types";
import { formatRub } from "@/lib/money";
import { PENDING_VIEW_TEXT, type PendingView } from "@/lib/states";
import { ItemMatch } from "./ItemMatch";

type Props = { items: OrderItem[]; pendingView: PendingView };

/** Позиции таблицей (от 640px). */
export function ItemsTable({ items, pendingView }: Props) {
  return (
    <table className="w-full table-fixed border-collapse text-sm">
      <caption className="sr-only">Позиции заявки</caption>
      <colgroup>
        <col className="w-10" />
        <col />
        <col className="w-24" />
        <col className="w-28" />
        <col className="w-32" />
        <col className="w-36" />
      </colgroup>
      <thead>
        <tr className="border-b border-slate-200 text-left text-xs font-medium text-slate-600">
          <th scope="col" className="py-2 pr-2 font-medium">№</th>
          <th scope="col" className="py-2 pr-4 font-medium">Позиция</th>
          <th scope="col" className="py-2 pr-4 text-right font-medium">Кол-во</th>
          <th scope="col" className="py-2 pr-4 text-right font-medium">Цена</th>
          <th scope="col" className="py-2 pr-4 text-right font-medium">Сумма</th>
          <th scope="col" className="py-2 font-medium">Срок отгрузки</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="border-b border-slate-100 align-top last:border-0">
            <td className="py-4 pr-2 tabular-nums text-slate-600">{item.id}</td>
            <td className="py-4 pr-4">
              <ItemMatch item={item} pendingView={pendingView} />
            </td>
            <td className="py-4 pr-4 text-right tabular-nums whitespace-nowrap">
              {item.quantity} {item.unit}
            </td>
            {item.status === "matched" ? (
              <>
                <td className="py-4 pr-4 text-right tabular-nums whitespace-nowrap">
                  {formatRub(item.unitPriceKopecks)}
                </td>
                <td className="py-4 pr-4 text-right font-medium tabular-nums whitespace-nowrap">
                  {formatRub(item.lineTotalKopecks)}
                </td>
                <td className="py-4 text-slate-700">{item.shippingEta}</td>
              </>
            ) : pendingView === "matching" ? (
              <>
                <td className="py-4 pr-4 text-right text-slate-600 italic">уточняется</td>
                <td className="py-4 pr-4 text-right text-slate-600 italic">уточняется</td>
                <td className="py-4 text-slate-600 italic">уточняется</td>
              </>
            ) : (
              <td colSpan={3} className="py-4 text-slate-600">
                {PENDING_VIEW_TEXT[pendingView].price}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
