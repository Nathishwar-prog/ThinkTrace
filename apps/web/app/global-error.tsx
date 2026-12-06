"use client";
import { ErrorState } from "@thinktrace/ui";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main id="main" className="container section">
          <ErrorState retry={reset} />
        </main>
      </body>
    </html>
  );
}
