import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <main className="space-y-8">
      <section className="card-surface rounded-[2rem] p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
          Blog
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Articles built with static generation.
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
          Each post is generated ahead of time with its own slug and loading
          state. The result is a fast, cacheable content experience.
        </p>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="card-surface flex h-full flex-col rounded-[1.75rem] p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(15,23,42,0.1)]"
          >
            <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
              {post.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href={`/posts/${post.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-950 underline decoration-amber-400 decoration-2 underline-offset-4"
              >
                Read article
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

