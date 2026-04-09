export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  body: string[];
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "routing-basics",
    title: "Routing Basics in the App Router",
    excerpt:
      "A quick tour of static segments, nested layouts, loading states, and generated paths.",
    date: "2026-04-08",
    readingTime: "4 min read",
    tags: ["App Router", "SSG", "Layouts"],
    body: [
      "The App Router lets each segment own its data, UI, and loading behavior. That keeps the mental model local: if a route needs a skeleton, add a loading file in that segment. If it needs static paths, export generateStaticParams alongside the page.",
      "For a blog, that separation is useful because the list page can stay fully static while the detail page resolves a slug into prebuilt HTML. You get fast navigation without adding client-side complexity.",
    ],
  },
  {
    slug: "static-generation",
    title: "Why Static Generation Still Wins for Content",
    excerpt:
      "Static pages are still the cleanest default for content that changes infrequently.",
    date: "2026-04-08",
    readingTime: "3 min read",
    tags: ["Content", "Performance", "SEO"],
    body: [
      "If the data is known at build time, static generation removes a whole class of runtime failure modes. There is no request-time fetch, so the page starts faster and is easier to cache.",
      "That does not mean static is always right. It means static is the best baseline when the content is stable and the user experience benefits from instant delivery.",
    ],
  },
  {
    slug: "server-data-flow",
    title: "Server Data Flow in Practice",
    excerpt:
      "Keep fetches close to the component that needs them, and choose the simplest mutation surface that fits.",
    date: "2026-04-08",
    readingTime: "5 min read",
    tags: ["Server Components", "Route Handlers", "Forms"],
    body: [
      "A server component can prefetch data and hand it to a client component as initial state. That keeps the initial render fast and makes the client layer mostly responsible for interactions.",
      "For mutations, a route handler is a good choice when you want a plain HTTP endpoint that can be called from forms, third-party clients, or background jobs.",
    ],
  },
];

export function getAllPosts() {
  return posts;
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}
