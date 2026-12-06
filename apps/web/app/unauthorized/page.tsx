import Link from "next/link";
export default function Unauthorized() {
  return (
    <main id="main" className="container section">
      <h1>Access denied</h1>
      <p>This area requires an administrator account.</p>
      <Link href="/dashboard">Return to your dashboard</Link>
    </main>
  );
}
