import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { getCurriculum } from "@/lib/server/services";
import { Roadmap } from "@/components/roadmap";
import { PageHeader } from "@thinktrace/ui";
export default async function Page() {
  await requireAdmin();
  const data = await getCurriculum();
  return (
    <>
      <PageHeader
        title="Curriculum preview"
        description="Read-only metadata. Release status does not imply lesson content exists."
      />
      <Suspense>
        <Roadmap {...data} />
      </Suspense>
    </>
  );
}
