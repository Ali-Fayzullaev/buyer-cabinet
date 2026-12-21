import { ArrowRight } from "lucide-react";
import type { OrderItem } from "@/data/types";
import { formatRub } from "@/lib/money";
import type { PendingView } from "@/lib/states";
import { ItemMatch, pendingPrice, Shipping } from "./ItemMatch";

type Props = { items: OrderItem[]; visible: Set<OrderItem>; pendingView: PendingView };

export function ItemsTable({ items, visible, pendingView }: Props) {
  return (
    <table className="positions" data-filtered={!visible.size}>
      <caption className="sr-only">Позиции заявки</caption>
      <thead>
        <tr>
          <th scope="col">№</th>
          <th scope="col">Вы запросили</th>
          <th scope="col">Наше предложение</th>
          <th scope="col">Кол-во</th>
          <th scope="col">Цена</th>
          <th scope="col">Сумма</th>
          <th scope="col">Отгрузка</th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr key={item.id} data-filtered={!visible.has(item)}>
            <td>{item.id}</td>
            <td><div className="request">{item.clientName}<ArrowRight size={17} /></div></td>
            <td><ItemMatch item={item} pendingView={pendingView} /></td>
            <td>{item.quantity} {item.unit}</td>
            {item.status === "matched" ? (
              <>
                <td>{formatRub(item.unitPriceKopecks)}</td>
                <td className="font-semibold">{formatRub(item.lineTotalKopecks)}</td>
                <td><Shipping eta={item.shippingEta} /></td>
              </>
            ) : pendingView === "received" ? (
              <>
                <td className="unpriced">{pendingPrice(pendingView)}</td>
                <td className="unpriced">{pendingPrice(pendingView)}</td>
                <td className="unpriced">{pendingPrice(pendingView)}</td>
              </>
            ) : (
              <td colSpan={3} className="pending-price">{pendingPrice(pendingView)}</td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
