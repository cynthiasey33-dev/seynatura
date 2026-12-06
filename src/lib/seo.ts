export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} · Seynatura` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} · Seynatura` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});