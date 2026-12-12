const STORAGE_KEY = "taskflow:v2";

const seedTasks = [
  {
    id: "seed-1",
    title: "Mempelajari React JS",
    category: "Belajar",
    priority: "medium",
    dueDate: "",
    done: false,
    notes: "",
    createdAt: Date.now() - 3000,
  },
  {
    id: "seed-2",
    title: "Membuat desain dashboard",
    category: "Design",
    priority: "high",
    dueDate: "",
    done: true,
    notes: "",
    createdAt: Date.now() - 2000,
  },
  {
    id: "seed-3",
    title: "Menyelesaikan proyek TaskFlow",
    category: "Project",
    priority: "high",
    dueDate: "",
    done: false,
    notes: "",
    createdAt: Date.now() - 1000,
  },
];

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...seedTasks];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...seedTasks];
  } catch {
    return [...seedTasks];
  }
}

function write(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    /* storage penuh / tidak tersedia */
  }
}

// Lapisan ini sengaja dibuat async agar mudah ditukar dengan fetch ke backend
// sungguhan tanpa mengubah komponen/context pemanggilnya.
export const taskService = {
  async getAll() {
    return read();
  },

  async saveAll(tasks) {
    write(tasks);
    return tasks;
  },

  async reset() {
    write(seedTasks);
    return [...seedTasks];
  },
};
