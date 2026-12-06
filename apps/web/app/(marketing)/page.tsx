import Link from "next/link";
import { ArrowUpRight, Route, Braces, ScanLine } from "lucide-react";
import { BinarySearch } from "@/components/binary-search";
import { levels } from "@thinktrace/curriculum";
export default function Home() {
  return (
    <main id="main">
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> A BETTER WAY TO LEARN DSA
          </p>
          <h1>
            Don’t just learn
            <br />
            algorithms.
            <br />
            <span>
              Learn to think
              <br className="desktop-break" /> in them.
            </span>
          </h1>
          <p className="hero-description">
            Go beyond memorized solutions. Build real problem-solving intuition,
            one clear thought at a time.
          </p>
          <div className="hero-buttons">
            <Link className="button primary" href="/sign-up">
              Start learning <ArrowUpRight size={18} />
            </Link>
            <Link className="button secondary" href="/curriculum">
              Explore curriculum <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="hero-note">
            Your journey starts with a plan. No experience required.
          </p>
        </div>
        <div className="hero-lab">
          <BinarySearch />
          <div className="lab-caption">
            <span>SEE THE LOGIC. FOLLOW THE TRACE.</span>
            <span>Interactive preview ↗</span>
          </div>
        </div>
      </section>
      <section className="principle-strip">
        <div className="container">
          <span>Built for understanding.</span>
          <p>
            Not another question bank.
            <br className="mobile-only" /> A foundation for independent
            thinking.
          </p>
          <span className="mono">THINK → TRACE → SOLVE</span>
        </div>
      </section>
      <section id="method" className="section container">
        <div className="section-heading">
          <p className="eyebrow">THE THINKTRACE METHOD</p>
          <h2>
            From “I’ve seen this”
            <br />
            to “I can solve this.”
          </h2>
          <p>
            Memorizing solutions skips the most important part: the thinking.
            Make each step of the process visible.
          </p>
        </div>
        <div className="method-grid">
          {[
            ["Understand", "Define the problem before reaching for code."],
            ["Visualize", "Follow the data. See what changes and why."],
            ["Think", "Find the pattern and build your reasoning."],
            ["Implement", "Turn a clear idea into a working solution."],
            ["Optimize", "Question the trade-offs. Refine your approach."],
            ["Master", "Apply what you know to something unfamiliar."],
          ].map(([title, description], i) => (
            <div key={title}>
              <span className="method-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section curriculum-section">
        <div className="container">
          <div className="split section-heading">
            <div>
              <p className="eyebrow">A PATH, NOT A PILE OF PROBLEMS</p>
              <h2>
                One connected journey.
                <br />
                Six levels of understanding.
              </h2>
            </div>
            <Link href="/curriculum" className="text-link">
              Explore all 40 modules <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="level-grid">
            {levels.map((l) => (
              <Link
                href={`/curriculum?level=${l.id}`}
                className="level-card"
                key={l.id}
              >
                <span className="mono muted">LEVEL 0{l.displayOrder}</span>
                <h3>{l.title}</h3>
                <span className="small-text">
                  Planned content <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="features" className="container section">
        <div className="section-heading">
          <p className="eyebrow">A WORKSPACE FOR YOUR THINKING</p>
          <h2>
            Start with structure.
            <br />
            Grow into practice.
          </h2>
          <p>
            Available today: your learning plan, curriculum roadmap, and account
            workspace. The learning tools below are on the way.
          </p>
        </div>
        <div className="three-grid">
          {[
            [
              Route,
              "Your personal roadmap",
              "Available now",
              "Explore the curriculum and set a study rhythm that fits your life.",
            ],
            [
              ScanLine,
              "Algorithm labs",
              "Phase 3 · Upcoming",
              "Inspect each step, pointer and decision in a dedicated visual workspace.",
            ],
            [
              Braces,
              "A place to practice",
              "Phases 4–8 · Upcoming",
              "Code, recognize patterns, practice reasoning and learn with a Socratic mentor.",
            ],
          ].map(([Icon, title, status, copy]) => {
            const I = Icon as typeof Route;
            return (
              <article className="feature" key={String(title)}>
                <I size={24} />
                <p className="small-text accent">{String(status)}</p>
                <h3>{String(title)}</h3>
                <p>{String(copy)}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="container thinking-section">
        <div>
          <p className="eyebrow">THE DIFFERENCE IS IN THE REASONING</p>
          <h2>
            Same problem.
            <br />A better question.
          </h2>
          <p>
            For Two Sum, try asking: “What information could I remember to avoid
            checking every pair?”
          </p>
        </div>
        <div className="comparison">
          <div>
            <span className="mono">01 / CHECK EVERY PAIR</span>
            <h3>
              Nested loops <span>O(n²)</span>
            </h3>
            <p>
              Compare each number with every later number. Simple, but work
              grows quadratically. O(1) extra space.
            </p>
          </div>
          <div>
            <span className="mono accent">02 / REMEMBER WHAT YOU’VE SEEN</span>
            <h3>
              Hash map <span>O(n) expected</span>
            </h3>
            <p>
              Look up the complement as you go. Trade O(n) additional space for
              expected linear time.
            </p>
          </div>
        </div>
      </section>
      <section className="container section languages">
        <p className="eyebrow">THINK IN LOGIC. EXPRESS IT YOUR WAY.</p>
        <div>
          <span>Java</span>
          <span>Python</span>
          <span>C++</span>
          <span>JavaScript</span>
        </div>
        <p>
          Four intended learning languages. Code execution arrives in Phase 4.
        </p>
      </section>
      <section className="final-cta container">
        <p className="eyebrow">YOUR NEXT STEP</p>
        <h2>
          Great solutions start
          <br />
          with clear thinking.
        </h2>
        <Link className="button primary" href="/sign-up">
          Build your learning plan <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}
