import { redirect } from "next/navigation";
import { getMyData } from "@/lib/server/services";
import { Onboarding } from "@/components/onboarding";
import { Brand } from "@/components/brand";
export const metadata = { robots: { index: false, follow: false } };
export default async function Page() {
  const data = await getMyData();
  if (data.profile?.onboardingCompletedAt) redirect("/dashboard");
  return (
    <main id="main" className="container section onboarding">
      <div className="auth-top">
        <Brand />
      </div>
      <Onboarding userId={data.user.id} />
    </main>
  );
}
