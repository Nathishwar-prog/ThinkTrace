import Link from "next/link";
export const metadata = { title: "About", alternates: { canonical: "/about" } };
export default function About() {
  return (
    <main id="main" className="container section prose">
      <p className="eyebrow">WHY THINKTRACE EXISTS</p>
      <h1>Understanding travels further than memorization.</h1>
      <p>
        ThinkTrace is being built for learners who want to solve unfamiliar
        problems independently. Our method connects understanding,
        visualization, reasoning, implementation, optimization and mastery.
      </p>
      <h2>Start where you are</h2>
      <p>
        Whether you’re learning programming, preparing for placements or
        sharpening your interview skills, the curriculum gives you a clear view
        of the road ahead.
      </p>
      <h2>An honest foundation</h2>
      <p>
        Phase 1 provides a real account, a personalized learning plan, and a
        complete curriculum roadmap. Courses, algorithm labs, code execution and
        mentoring are planned for future releases.
      </p>
      <Link href="/curriculum" className="button primary">
        Find your starting point
      </Link>
    </main>
  );
}
