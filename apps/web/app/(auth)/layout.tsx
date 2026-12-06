import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/providers";
export const metadata = { robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-layout">
      <aside className="auth-aside">
        <Brand />
        <div>
          <p className="eyebrow">LEARN THE LOGIC. TRACE THE THINKING.</p>
          <h2>
            Every great solution
            <br />
            starts with a<br />
            better question.
          </h2>
          <p>
            A structured path from your first algorithm to independent
            problem-solving.
          </p>
          <p className="mono">UNDERSTAND → THINK → MASTER</p>
        </div>
        <ThemeToggle />
      </aside>
      <main id="main" className="auth-main">
        {children}
      </main>
    </div>
  );
}
