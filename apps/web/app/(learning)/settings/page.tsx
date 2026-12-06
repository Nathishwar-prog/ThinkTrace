import { headers } from "next/headers";
import { getAuth } from "@thinktrace/auth";
import { getMyData } from "@/lib/server/services";
import {
  requireCompletedOnboarding,
  getCurrentSession,
} from "@/lib/server/auth";
import {
  AppearanceForm,
  LearningForm,
  SecurityForm,
} from "@/components/account-forms";
import { PageHeader, Card, Badge } from "@thinktrace/ui";
export default async function Page() {
  const { profile } = await requireCompletedOnboarding();
  const [data, sessions, current] = await Promise.all([
    getMyData(),
    getAuth().api.listSessions({ headers: await headers() }),
    getCurrentSession(),
  ]);
  return (
    <>
      <PageHeader
        title="Settings"
        description="A workspace that fits how you learn."
      />
      <div className="settings-grid">
        <AppearanceForm initial={data.preferences} />
        <LearningForm initial={profile} />
        <SecurityForm
          sessions={sessions.map((s) => ({
            id: s.id,
            createdAt: s.createdAt.toISOString(),
            expiresAt: s.expiresAt.toISOString(),
          }))}
          currentSessionId={current!.session.id}
        />
        <Card>
          <h2>Your account</h2>
          <p>{data.user.name}</p>
          <p>{data.user.email}</p>
          <Badge>Email verified</Badge>
          <p className="small-text" style={{ marginTop: 20 }}>
            Use the account menu to sign out. Email changes and account deletion
            are not available in Phase 1.
          </p>
        </Card>
      </div>
    </>
  );
}
