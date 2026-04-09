import Link from "next/link";

export default function Home() {
  return (
    <main className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
      <section className="rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
          Next.js App Router exercises
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          A static blog and a full-stack todo app in one App Router project.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          The blog demonstrates SSG with generateStaticParams, while the todo flow
          shows a server component prefetching data and a client form mutating it
          through route handlers.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/posts"
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            View blog
          </Link>
          <Link
            href="/todos"
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Open todos
          </Link>
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_20px_60px_rgba(15,23,42,0.18)] sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">
          What is included
        </p>
        <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
          <li>• Static posts index at /posts</li>
          <li>• Static blog detail pages at /posts/[slug]</li>
          <li>• Loading skeletons for both post routes</li>
          <li>• GET, POST, and DELETE todo API route handlers</li>
          <li>• Server-rendered todo page with a client form</li>
        </ul>
        <p className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-300">
          The todo app also includes a short discussion of when Server Actions are
          the better fit than Route Handlers.
        </p>
      </section>
    </main>
  );
}
