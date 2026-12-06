import Link from "next/link";
import { upcoming } from "@/lib/navigation";
import { Badge, Card, PageHeader } from "@thinktrace/ui";
export default function Page() {
  const item = upcoming.find((v) => v.path === "assessments")!;
  return (
    <>
      <PageHeader eyebrow="ON THE ROADMAP" title={item.title} />
      <Card>
        <Badge>Phase {item.phase} · Upcoming</Badge>
        <h2 style={{ marginTop: 20 }}>A foundation for what comes next.</h2>
        <p>{item.description}</p>
        <p>
          ThinkTrace is in Phase 1: Application Foundation. This feature is not
          available yet.
        </p>
        <Link href="/roadmap" className="button primary">
          Explore your roadmap
        </Link>
      </Card>
    </>
  );
}
