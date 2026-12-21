import type { OrderItem } from "@/data/types";
import { formatRub } from "@/lib/money";
import { PENDING_VIEW_TEXT, type PendingView } from "@/lib/states";
import { ItemMatch } from "./ItemMatch";

/** Позиция карточкой (телефон, до 640px). */
export function ItemCard({ item, pendingView }: { item: OrderItem; pendingView: PendingView }) {
  return (
    <article aria-label={`Позиция ${item.id}`} className="rounded-xl border border-slate-200 p-4">
      <p className="mb-2 text-xs font-medium text-slate-500">Позиция {item.id}</p>
      <ItemMatch item={item} pendingView={pendingView} />

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-sm">
        <Field label="Количество">
          {item.quantity} {item.unit}
        </Field>
        {item.status === "matched" ? (
          <>
            <Field label="Цена">{formatRub(item.unitPriceKopecks)}</Field>
            <Field label="Сумма" strong>
              {formatRub(item.lineTotalKopecks)}
            </Field>
            <Field label="Срок отгрузки">{item.shippingEta}</Field>
          </>
        ) : pendingView === "matching" ? (
          <>
            <Field label="Цена" muted>уточняется</Field>
            <Field label="Сумма" muted>уточняется</Field>
            <Field label="Срок отгрузки" muted>уточняется</Field>
          </>
        ) : (
          <Field label="Цена и сумма" muted>
            {PENDING_VIEW_TEXT[pendingView].price}
          </Field>
        )}
      </dl>
    </article>
  );
}

function Field({
  label,
  children,
  strong,
  muted,
}: {
  label: string;
  children: React.ReactNode;
  strong?: boolean;
  muted?: boolean;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-slate-600">{label}</dt>
      <dd
        className={`tabular-nums ${strong ? "font-semibold" : ""} ${muted ? "text-slate-600 italic" : "text-slate-900"}`}
      >
        {children}
      </dd>
    </div>
  );
}
