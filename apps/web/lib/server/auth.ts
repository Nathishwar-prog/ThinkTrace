import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@thinktrace/auth";
import { database, profiles } from "@thinktrace/database";
import { eq } from "drizzle-orm";
export async function getCurrentSession() {
  return getAuth().api.getSession({ headers: await headers() });
}
export async function getCurrentUser() {
  return (await getCurrentSession())?.user ?? null;
}
export async function requireAuthenticatedUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");
  return user;
}
export async function requireVerifiedUser() {
  const user = await requireAuthenticatedUser();
  if (!user.emailVerified) redirect("/verify-email");
  return user;
}
export async function requireCompletedOnboarding() {
  const user = await requireVerifiedUser();
  const [profile] = await database()
    .db.select()
    .from(profiles)
    .where(eq(profiles.userId, user.id));
  if (!profile?.onboardingCompletedAt) redirect("/onboarding");
  return { user, profile };
}
export async function requireAdmin() {
  const user = await requireVerifiedUser();
  if (user.role !== "admin") redirect("/unauthorized");
  return user;
}
