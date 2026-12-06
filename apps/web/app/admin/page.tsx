import { adminStats } from "@/lib/server/services";
import { Card, PageHeader } from "@thinktrace/ui";
import { label } from "@thinktrace/shared";
export default async function Page() {
  const stats = await adminStats();
  return (
    <>
      <PageHeader
        eyebrow="ADMINISTRATION"
        title="Foundation overview"
        description="Live aggregate counts from the application database."
      />
      <div className="stat-grid">
        {Object.entries(stats).map(([key, value]) => (
          <Card key={key}>
            <p className="stat-label">{label(key)}</p>
            <div className="stat-value">{value}</div>
          </Card>
        ))}
      </div>
      <Card>
        <h2>Read-only administration</h2>
        <p>
          Review registered learners and curriculum metadata. Course management
          and production administration tools are planned for later phases.
        </p>
      </Card>
    </>
  );
}
