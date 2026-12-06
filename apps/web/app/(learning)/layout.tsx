import { requireCompletedOnboarding } from "@/lib/server/auth";
import { getMyData, getCurriculum } from "@/lib/server/services";
import { AppShell } from "@/components/app-shell";
export const metadata = { robots: { index: false, follow: false } };
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireCompletedOnboarding();
  const [data, curriculum] = await Promise.all([getMyData(), getCurriculum()]);
  return (
    <AppShell
      name={data.user.name}
      role={data.user.role}
      preferences={data.preferences}
      modules={curriculum.modules}
    >
      {children}
    </AppShell>
  );
}
