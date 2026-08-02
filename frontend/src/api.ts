export interface Todo {
  id: number;
  title: string;
  is_done: boolean;
  created_at: string;
  updated_at: string;
}

// Configurable via .env: VITE_API_URL=http://localhost:3333/api
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3333/api";

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
    } catch {
      // ignore body parse errors
    }
    throw new Error(message);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const todosApi = {
  list: (): Promise<Todo[]> => fetch(`${API_URL}/todos`).then((r) => handle<Todo[]>(r)),

  create: (title: string): Promise<Todo> =>
    fetch(`${API_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }).then((r) => handle<Todo>(r)),

  toggle: (id: number): Promise<Todo> =>
    fetch(`${API_URL}/todos/${id}/toggle`, { method: "PATCH" }).then((r) =>
      handle<Todo>(r)
    ),

  update: (id: number, title: string): Promise<Todo> =>
    fetch(`${API_URL}/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }).then((r) => handle<Todo>(r)),

  remove: (id: number): Promise<void> =>
    fetch(`${API_URL}/todos/${id}`, { method: "DELETE" }).then((r) =>
      handle<void>(r)
    ),
};
