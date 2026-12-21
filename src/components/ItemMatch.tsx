import type { OrderItem } from "@/data/types";
import { PENDING_VIEW_TEXT, type PendingView } from "@/lib/states";

/** Связь «Вы запросили → Мы предлагаем». Длинные названия переносятся, не обрезаются. */
export function ItemMatch({ item, pendingView }: { item: OrderItem; pendingView: PendingView }) {
  const muted = item.status === "pending" && pendingView === "excluded";
  return (
    <div className={`min-w-0 break-words ${muted ? "text-slate-500" : ""}`}>
      <p className="text-xs font-medium text-slate-600">Вы запросили</p>
      <p className={muted ? "" : "text-slate-800"}>{item.clientName}</p>

      <div className="mt-2 flex gap-2">
        <span aria-hidden="true" className="select-none pt-4 text-slate-400">
          ↳
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-600">Мы предлагаем</p>
          {item.status === "matched" ? (
            <>
              <p className="font-medium text-slate-900">{item.supplierName}</p>
              <p className="text-xs text-slate-600">Артикул {item.supplierSku}</p>
            </>
          ) : (
            <>
              <PendingBadge view={pendingView} />
              <p className="mt-1 text-sm text-slate-600">{PENDING_VIEW_TEXT[pendingView].hint}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function PendingBadge({ view }: { view: PendingView }) {
  return (
    <span className="mt-0.5 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-300">
      {view === "matching" && (
        <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-slate-500 motion-reduce:animate-none" />
      )}
      {PENDING_VIEW_TEXT[view].badge}
    </span>
  );
}
