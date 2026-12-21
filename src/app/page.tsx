import { Suspense } from "react";
import { Cabinet } from "@/components/Cabinet";
import { CabinetFromUrl } from "@/components/CabinetFromUrl";
import { DEFAULT_STEP } from "@/lib/states";

export default function Page() {
  // В статическом HTML — состояние по умолчанию; на клиенте подставляется ?state=...
  return (
    <Suspense fallback={<Cabinet stateId={DEFAULT_STEP} />}>
      <CabinetFromUrl />
    </Suspense>
  );
}
