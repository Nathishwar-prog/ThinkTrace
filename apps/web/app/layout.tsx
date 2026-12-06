import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ),
  title: {
    default: "ThinkTrace — Learn DSA Through Interactive Problem-Solving",
    template: "%s · ThinkTrace",
  },
  description:
    "Develop real algorithmic thinking through structured DSA learning, interactive visualizations, and guided problem-solving.",
  openGraph: {
    title: "ThinkTrace",
    description: "Learn the logic. Trace the thinking. Master the solution.",
    type: "website",
  },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          {children}
        </Providers>
      </body>
    </html>
  );
}

import "katex/dist/katex.min.css";
