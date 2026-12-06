import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="container section">
      <p className="eyebrow">404 / PATH NOT FOUND</p>
      <h1>A different path starts here.</h1>
      <p>This page doesn’t exist.</p>
      <Link className="button primary" href="/">
        Return home
      </Link>
    </main>
  );
}
