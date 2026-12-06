import Link from "next/link";
import { requireAdmin } from "@/lib/server/auth";
import { Brand } from "@/components/brand";
export const metadata = { robots: { index: false, follow: false } };
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();
  return (
    <>
      <header className="marketing-header">
        <div className="container nav-row">
          <Brand />
          <nav className="nav-actions" aria-label="Administration">
            <Link href="/admin">Overview</Link>
            <Link href="/admin/users">Users</Link>
            <Link href="/admin/curriculum">Curriculum</Link>
            <Link href="/admin/content">Content</Link>
            <Link href="/dashboard">Workspace</Link>
          </nav>
        </div>
      </header>
      <main id="main" className="container section">
        {children}
      </main>
    </>
  );
}
