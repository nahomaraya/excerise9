import { getTodos } from "@/lib/todos-store";
import TodoBoard from "./todo-board";

export const dynamic = "force-dynamic";

export default function TodosPage() {
  const todos = getTodos();

  return (
    <main className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="card-surface rounded-[2rem] p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
          Full-stack todo API
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Server-prefetched todos with API-driven mutations.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          The page loads data on the server, then hands it to a client component
          that posts new todos and deletes existing ones through route handlers.
        </p>

        <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-white/80 p-5">
          <p className="text-sm font-semibold text-slate-950">
            Server Actions vs Route Handlers
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Use Server Actions when the interaction is tightly coupled to a form in
            your Next app and you want less client code. Use Route Handlers when
            you need a reusable HTTP endpoint, support non-React consumers, or keep
            the API boundary explicit.
          </p>
        </div>
      </section>

      <TodoBoard initialTodos={todos} />
    </main>
  );
}
