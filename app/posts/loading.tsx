export default function PostsLoading() {
  return (
    <div className="space-y-6">
      <div className="card-surface rounded-[2rem] p-8 sm:p-10">
        <div className="h-4 w-36 animate-pulse rounded-full bg-slate-200" />
        <div className="mt-5 h-10 w-3/4 animate-pulse rounded-2xl bg-slate-200" />
        <div className="mt-4 h-5 w-full animate-pulse rounded-full bg-slate-200" />
        <div className="mt-2 h-5 w-5/6 animate-pulse rounded-full bg-slate-200" />
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="card-surface rounded-[1.75rem] p-6">
            <div className="h-3 w-28 animate-pulse rounded-full bg-slate-200" />
            <div className="mt-4 h-7 w-4/5 animate-pulse rounded-2xl bg-slate-200" />
            <div className="mt-3 h-5 w-full animate-pulse rounded-full bg-slate-200" />
            <div className="mt-2 h-5 w-11/12 animate-pulse rounded-full bg-slate-200" />
            <div className="mt-6 h-4 w-28 animate-pulse rounded-full bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
