import Link from "next/link";
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="ThinkTrace home">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M7 7h17M7 7v18h17M15 7v9h9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="7" cy="7" r="3" />
        <circle cx="24" cy="7" r="3" />
        <circle cx="24" cy="16" r="3" />
        <circle cx="24" cy="25" r="3" />
      </svg>
      <span>ThinkTrace</span>
    </Link>
  );
}
