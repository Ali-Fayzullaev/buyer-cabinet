"use client";

import { useSearchParams } from "next/navigation";
import { parseStateParam } from "@/lib/states";
import { Cabinet } from "./Cabinet";

/** Читает ?state=... на клиенте (статический экспорт не знает query на этапе сборки). */
export function CabinetFromUrl() {
  const stateId = parseStateParam(useSearchParams().get("state"));
  // При смене этапа открываем всю заявку, даже если до этого действовал фильтр или поиск.
  return <Cabinet key={stateId} stateId={stateId} />;
}
