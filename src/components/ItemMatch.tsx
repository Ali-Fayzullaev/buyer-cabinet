import { Clock3, Truck } from "lucide-react";
import type { OrderItem } from "@/data/types";
import { PENDING_VIEW_TEXT, type PendingView } from "@/lib/states";
import { PhotoViewer } from "./PhotoViewer";

// Каждая миниатюра занимает одну из девяти ячеек спрайта.
const illustrations = [
  "DEMO-001", "DEMO-002", "DEMO-003",
  "DEMO-004", "DEMO-005", "DEMO-006",
  "DEMO-007", "DEMO-008", "DEMO-009",
];

export function ItemMatch({ item, pendingView }: { item: OrderItem; pendingView: PendingView }) {
  if (item.status === "pending") {
    const { badge, hint } = PENDING_VIEW_TEXT[pendingView];
    if (pendingView === "received") {
      return <span className="badge sourcing" title={hint}>{badge}</span>;
    }
    return (
      <div className="pending">
        <span>{pendingView === "matching" && <Clock3 size={15} />}{badge}</span>
        <small>{hint}</small>
      </div>
    );
  }
  const index = illustrations.indexOf(item.supplierSku);
  return (
    <div className="offer">
      {index >= 0 && (
        <PhotoViewer className="thumbnail" title={item.supplierName}
          caption={`Арт. ${item.supplierSku} · Изображение для примера`}>
          <span className="product-photo" style={{ backgroundPosition: `${index % 3 * 50}% ${Math.floor(index / 3) * 50}%` }} />
        </PhotoViewer>
      )}
      <div>
        <p>{item.supplierName}</p>
        <small>Арт. {item.supplierSku}</small>
      </div>
    </div>
  );
}

export function Shipping({ eta }: { eta: string }) {
  const [days, after] = eta.split(" после ");
  return (
    <div className="shipping">
      <Truck size={17} />
      <div>{days.replace("-", "–").replace("рабочих", "раб.")}{after && <small>после {after}</small>}</div>
    </div>
  );
}

export function pendingPrice(view: PendingView) {
  return view === "matching" ? "Цену и срок отгрузки уточняем" : PENDING_VIEW_TEXT[view].price;
}
