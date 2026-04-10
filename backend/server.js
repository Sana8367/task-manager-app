const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// file storage
const dataPath = path.join(__dirname, "data", "tasks.json");

// read tasks
function readTasks() {
  const data = fs.readFileSync(dataPath);
  return JSON.parse(data);
}

// save tasks
function saveTasks(tasks) {
  fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2));
}

// GET all tasks
app.get("/tasks", (req, res) => {
  try {
    const tasks = readTasks();
    res.json({
      success: true,
      data: tasks
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// CREATE task
app.post("/tasks", (req, res) => {
  try {
    const { title } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title is required" });
    }

    const tasks = readTasks();

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveTasks(tasks);

    res.status(201).json({
      success: true,
      data: newTask
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to create task" });
  }
});

// UPDATE task status
app.patch("/tasks/:id", (req, res) => {
  try {
    const tasks = readTasks();
    const id = Number(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    task.completed = !task.completed;

    saveTasks(tasks);

    res.json({
      success: true,
      data: task
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to update task" });
  }
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    let tasks = readTasks();

    const exists = tasks.find(t => t.id === id);

    if (!exists) {
      return res.status(404).json({ error: "Task not found" });
    }

    tasks = tasks.filter(t => t.id !== id);

    saveTasks(tasks);

    res.json({
      success: true,
      message: "Task deleted"
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to delete task" });
  }
});
// EDIT task title
app.put("/tasks/:id", (req, res) => {
  try {

    const id = Number(req.params.id);
    const { title } = req.body;

    const tasks = readTasks();

    const task = tasks.find(t => t.id === id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title is required" });
    }

    task.title = title.trim();

    saveTasks(tasks);

    res.json({
      success: true,
      data: task
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to edit task" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});