export default function PostLoading() {
  return (
    <article className="card-surface mx-auto max-w-4xl rounded-[2rem] p-8 sm:p-10">
      <div className="h-4 w-36 animate-pulse rounded-full bg-slate-200" />
      <div className="mt-5 h-10 w-4/5 animate-pulse rounded-2xl bg-slate-200" />
      <div className="mt-4 h-6 w-full animate-pulse rounded-full bg-slate-200" />
      <div className="mt-2 h-6 w-11/12 animate-pulse rounded-full bg-slate-200" />
      <div className="mt-8 flex flex-wrap gap-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-7 w-24 animate-pulse rounded-full bg-slate-200" />
        ))}
      </div>
      <div className="mt-10 space-y-4">
        <div className="h-5 w-full animate-pulse rounded-full bg-slate-200" />
        <div className="h-5 w-11/12 animate-pulse rounded-full bg-slate-200" />
        <div className="h-5 w-10/12 animate-pulse rounded-full bg-slate-200" />
      </div>
    </article>
  );
}
