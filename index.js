// index.js
const express = require("express");
const app = express();

app.use(express.json()); // parse JSON body

// initial in-memory array
let todos = [
  { id: 1, task: "Learn Node", done: false }
];

// Helper: generate next ID
function nextId() {
  return todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1;
}

/**
 * GET /todos
 * Returns all todos
 */
app.get("/todos", (req, res) => {
  res.json(todos);
});

/**
 * POST /todos
 * Body: { "task": "Practice Express" }
 * Adds a new todo with done=false
 */
app.post("/todos", (req, res) => {
  const { task } = req.body;
  if (!task || typeof task !== "string" || !task.trim()) {
    return res.status(400).json({ message: "Invalid 'task' in request body" });
  }

  const newTodo = { id: nextId(), task: task.trim(), done: false };
  todos.push(newTodo);
  res.status(201).json({ message: "Task created", todo: newTodo });
});

/**
 * PATCH /todos/:id
 * Marks the todo with :id as done (done = true)
 */
app.patch("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "Invalid id" });

  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ message: "Task not found" });

  todo.done = true;
  res.json({ message: "Task updated", todo });
});

// optional: a simple health route
app.get("/", (req, res) => res.send("To-Do API up"));

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
