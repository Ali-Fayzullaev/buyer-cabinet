import type { OrderItem } from "@/data/types";
import { formatRub } from "@/lib/money";
import type { PendingView } from "@/lib/states";
import { ItemMatch, pendingPrice, Shipping } from "./ItemMatch";

export function ItemCard({ item, pendingView }: { item: OrderItem; pendingView: PendingView }) {
  return (
    <article aria-label={`Позиция ${item.id}`}>
      <p className="item-label">№ {item.id} · Вы запросили</p>
      <p>{item.clientName}</p>
      <p className="item-label mt-3">Наше предложение</p>
      <ItemMatch item={item} pendingView={pendingView} />
      <dl>
        <div><dt>Кол-во</dt><dd>{item.quantity} {item.unit}</dd></div>
        {item.status === "matched" ? (
          <>
            <div><dt>Цена</dt><dd>{formatRub(item.unitPriceKopecks)}</dd></div>
            <div><dt>Сумма</dt><dd className="font-semibold">{formatRub(item.lineTotalKopecks)}</dd></div>
          </>
        ) : pendingView === "received" ? (
          <>
            <div><dt>Цена</dt><dd className="unpriced">{pendingPrice(pendingView)}</dd></div>
            <div><dt>Сумма</dt><dd className="unpriced">{pendingPrice(pendingView)}</dd></div>
          </>
        ) : (
          <div className="pending-price"><dt className="sr-only">Цена и сумма</dt><dd>{pendingPrice(pendingView)}</dd></div>
        )}
      </dl>
      {item.status === "matched" && (
        <div className="mt-3"><span className="sr-only">Отгрузка</span><Shipping eta={item.shippingEta} /></div>
      )}
      {pendingView === "received" && (
        <p className="mt-3 unpriced">Срок отгрузки — {pendingPrice(pendingView)}</p>
      )}
    </article>
  );
}
