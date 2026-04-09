"use client";

import { useState, useTransition } from "react";
import type { Todo } from "@/lib/todos-store";

type TodoBoardProps = {
  initialTodos: Todo[];
};

export default function TodoBoard({ initialTodos }: TodoBoardProps) {
  const [todos, setTodos] = useState(initialTodos);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function refreshTodos() {
    const response = await fetch("/api/todos");
    const data = (await response.json()) as { todos: Todo[] };
    setTodos(data.todos);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const nextTitle = title.trim();
    if (!nextTitle) {
      setError("Add a todo title before submitting.");
      return;
    }

    const response = await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: nextTitle }),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;
      setError(payload?.message ?? "Unable to add todo.");
      return;
    }

    setTitle("");
    startTransition(() => {
      void refreshTodos();
    });
  }

  async function handleDelete(id: number) {
    const response = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      return;
    }

    startTransition(() => {
      void refreshTodos();
    });
  }

  return (
    <section className="card-surface rounded-[2rem] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-semibold text-slate-950" htmlFor="todo-title">
          New todo
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="todo-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="min-h-12 flex-1 rounded-2xl border border-slate-200 bg-white px-4 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-amber-400"
            placeholder="Add something useful"
          />
          <button
            type="submit"
            disabled={isPending}
            className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Add todo
          </button>
        </div>
        {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      </form>

      <div className="mt-8 space-y-3">
        {todos.length ? (
          todos.map((todo) => (
            <article
              key={todo.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-4"
            >
              <div>
                <p className="font-medium text-slate-950">{todo.title}</p>
                <p className="text-xs text-slate-500">
                  {new Date(todo.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleDelete(todo.id)}
                className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                Delete
              </button>
            </article>
          ))
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
            No todos yet. Add the first one above.
          </p>
        )}
      </div>
    </section>
  );
}
