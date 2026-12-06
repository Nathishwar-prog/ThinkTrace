export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/about", "/curriculum"],
      disallow: [
        "/api/",
        "/admin",
        "/dashboard",
        "/onboarding",
        "/profile",
        "/settings",
        "/roadmap",
        "/sign-in",
        "/sign-up",
        "/verify-email",
        "/reset-password",
        "/forgot-password",
      ],
    },
    sitemap: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/sitemap.xml`,
  };
}
