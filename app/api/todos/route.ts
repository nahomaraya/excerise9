import { NextResponse } from "next/server";
import { addTodo, getTodos } from "@/lib/todos-store";

export async function GET() {
  return NextResponse.json({ todos: getTodos() });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { title?: string }
    | null;

  const title = body?.title?.trim();

  if (!title) {
    return NextResponse.json(
      { message: "A todo title is required." },
      { status: 400 },
    );
  }

  const todo = addTodo(title);
  return NextResponse.json({ todo }, { status: 201 });
}
