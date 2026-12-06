export default function sitemap() {
  return ["/", "/about", "/curriculum"].map((path) => ({
    url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}${path}`,
  }));
}
