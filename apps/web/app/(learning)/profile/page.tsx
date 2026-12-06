import { getMyData } from "@/lib/server/services";
import { requireCompletedOnboarding } from "@/lib/server/auth";
import { ProfileForm, LearningForm } from "@/components/account-forms";
import { PageHeader } from "@thinktrace/ui";
export default async function Page() {
  const { profile } = await requireCompletedOnboarding();
  const data = await getMyData();
  return (
    <>
      <PageHeader
        title="Your profile"
        description="Make this workspace your own."
      />
      <div className="settings-grid">
        <ProfileForm
          name={data.user.name}
          email={data.user.email}
          username={profile.username}
          bio={profile.bio}
        />
        <LearningForm initial={profile} />
      </div>
    </>
  );
}
