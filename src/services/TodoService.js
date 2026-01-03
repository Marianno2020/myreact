const API_URL = "http://localhost:3000/api/todos";

export const TodoService = {
  getTodos: async ({ page = 1, limit = 5, search = "" }) => {
    const res = await fetch(
      `${API_URL}?page=${page}&limit=${limit}&search=${search}`
    );
    return res.json();
  },

  createTodo: async (todo) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    });
    return res.json();
  },

  deleteTodo: async (id) => {
    return fetch(`${API_URL}/${id}`, { method: "DELETE" });
  },

  updateTodo: async (id, todo) => {
    return fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    });
  },
};
