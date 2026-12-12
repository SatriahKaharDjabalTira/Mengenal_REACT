const API_URL = import.meta.env.VITE_API_URL ?? "/api/tasks";

async function request(path = "", options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error(
      "Tidak dapat terhubung ke server. Pastikan backend berjalan (npm run dev:api)."
    );
  }

  if (!res.ok) {
    let message = `Permintaan gagal (${res.status}).`;
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      /* abaikan body yang bukan JSON */
    }
    throw new Error(message);
  }

  if (res.status === 204) return null;
  return res.json();
}

export const taskService = {
  getAll: () => request(),

  create: (draft) =>
    request("", { method: "POST", body: JSON.stringify(draft) }),

  update: (id, patch) =>
    request(`/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(patch),
    }),

  remove: (id) =>
    request(`/${encodeURIComponent(id)}`, { method: "DELETE" }),

  clearCompleted: () => request("/completed", { method: "DELETE" }),

  reset: () => request("/reset", { method: "POST" }),
};
