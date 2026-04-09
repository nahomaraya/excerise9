import { NextResponse } from "next/server";
import { deleteTodo } from "@/lib/todos-store";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const todoId = Number(id);

  if (!Number.isInteger(todoId)) {
    return NextResponse.json({ message: "Invalid todo id." }, { status: 400 });
  }

  const deleted = deleteTodo(todoId);

  if (!deleted) {
    return NextResponse.json({ message: "Todo not found." }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
