export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};

type TodoState = {
  nextId: number;
  todos: Todo[];
};

const initialState: TodoState = {
  nextId: 4,
  todos: [
    {
      id: 1,
      title: "Draft the blog intro",
      completed: false,
      createdAt: "2026-04-08T09:00:00.000Z",
    },
    {
      id: 2,
      title: "Implement the posts routes",
      completed: true,
      createdAt: "2026-04-08T09:20:00.000Z",
    },
    {
      id: 3,
      title: "Wire up the todo API",
      completed: false,
      createdAt: "2026-04-08T09:35:00.000Z",
    },
  ],
};

const store = globalThis as typeof globalThis & { __todoState?: TodoState };

function getState() {
  if (!store.__todoState) {
    store.__todoState = {
      nextId: initialState.nextId,
      todos: [...initialState.todos],
    };
  }

  return store.__todoState;
}

export function getTodos() {
  return [...getState().todos].sort(
    (firstTodo, secondTodo) => secondTodo.id - firstTodo.id,
  );
}

export function addTodo(title: string) {
  const state = getState();
  const todo = {
    id: state.nextId++,
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  } satisfies Todo;

  state.todos.unshift(todo);
  return todo;
}

export function deleteTodo(id: number) {
  const state = getState();
  const previousLength = state.todos.length;
  state.todos = state.todos.filter((todo) => todo.id !== id);
  return state.todos.length !== previousLength;
}
