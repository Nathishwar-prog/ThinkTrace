import Link from "next/link";
import { Menu } from "lucide-react";
import { Brand } from "./brand";
import { ThemeToggle } from "./providers";
import { Button, Sheet } from "@thinktrace/ui";
const links = [
  ["Overview", "/about"],
  ["Our approach", "/#method"],
  ["Curriculum", "/curriculum"],
  ["Features", "/#features"],
];
export function MarketingNav() {
  return (
    <header className="marketing-header">
      <div className="container nav-row">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/sign-in" className="desktop-nav">
            Sign in
          </Link>
          <Link className="button primary small" href="/sign-up">
            Get started <span aria-hidden="true">↗</span>
          </Link>
          <div className="mobile-only">
            <Sheet
              title="Explore ThinkTrace"
              trigger={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation"
                >
                  <Menu size={20} />
                </Button>
              }
            >
              <nav className="mobile-links">
                {links.map(([label, href]) => (
                  <Link key={label} href={href}>
                    {label}
                  </Link>
                ))}
                <Link href="/sign-in">Sign in</Link>
              </nav>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer container">
      <div>
        <Brand />
        <p>
          Learn the logic. Trace the thinking.
          <br />
          Master the solution.
        </p>
      </div>
      <nav aria-label="Footer">
        <Link href="/curriculum">Curriculum</Link>
        <Link href="/about">About</Link>
        <Link href="/sign-in">Sign in</Link>
        <Link href="/sign-up">Create account</Link>
      </nav>
      <p>© {new Date().getFullYear()} ThinkTrace</p>
    </footer>
  );
}
