const express = require("express");
const Task = require("../models/Task");
const router = express.Router();

let nextId = 0;
const tasksMap = new Map();

// for tests - TODO remove later
// tasksMap.set(100, new Task({ id: 100, title: "test task 1", description: "description", priority: "medium" }));
// tasksMap.set(101, new Task({ id: 101, title: "test task 2", description: "description", priority: "high" }));
// tasksMap.set(102, new Task({ id: 102, title: "test task 3", description: "description", priority: "low" }));
// tasksMap.set(103, new Task({ id: 103, title: "test task 4", description: "description", priority: "high" }));
// tasksMap.set(104, new Task({ id: 104, title: "test task 5", description: "description", priority: "medium" }));
// tasksMap.set(105, new Task({ id: 105, title: "test task 6", description: "description", priority: "low" }));

// GET / api / tasks - Get all tasks
router.get("/", (req, res) => {
    const tasks = Array.from(tasksMap.values())
    res.status(200).json(tasks);
});

// POST / api / tasks - Create a new task
router.post('/', (req, res) => {
    const { title, description, priority } = req.body;
    if (!title) {
        return res.status(400).json({ error: "title must not be empty" });
    }
    if (!description) {
        return res.status(400).json({ error: "description must not be empty" });
    }
    const priorities = ['low', 'medium', 'high'];
    if (!priority || !priorities.includes(priority)) {
        return res.status(400).json({ error: "priority must be one of " + priorities });
    }

    const task = new Task({ id: ++nextId, title, description, priority });
    console.log(task);

    tasksMap.set(++nextId,task);

    res.status(201).json(task);
});

// PUT / api / tasks /: id - Update a task
router.put("/:id", (req, res) => {
    const { id } = req.params;
    
    if (Number.isNaN(id) || !tasksMap.has(Number(id))) {
        return res.status(404).json({ error: `task ${id} not found` });
    }

    const { title, description, priority, completed } = req.body;
    if (!title) {
        return res.status(400).json({ error: "title must not be empty" });
    }
    if (!description) {
        return res.status(400).json({ error: "description must not be empty" });
    }
    const priorities = ['low', 'medium', 'high'];
    if (!priority || !priorities.includes(priority)) {
        return res.status(400).json({ error: "priority must be one of " + priorities });
    }

    if (typeof completed !== 'boolean') {
        return res.status(400).json({ error: "completed must be a boolean" });
    }

    const task = tasksMap.get(Number(id));
    task.title = title;
    task.description = description;
    task.priority = priority;
    task.completed = completed;

    res.status(200).json(task);
});

// DELETE / api / tasks /: id - Delete a task
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    if (Number.isNaN(id) || !tasksMap.has(Number(id))) {
        return res.status(404).json({ error: `task ${id} not found` });
    }

    tasksMap.delete(Number(id));
    res.status(204).json("Deleted successfully");
});

// PATCH / api / tasks /: id / toggle - Toggle task completion status
router.patch("/:id/toggle", (req, res) =>{
    const { id } = req.params;

    if (Number.isNaN(id) || !tasksMap.has(Number(id))) {
        return res.status(404).json({ error: `task ${id} not found` });
    }
    const task = tasksMap.get(Number(id));
    const completed = !task.completed;
    task.completed = completed;

    res.status(200).json(task);
});

module.exports = router;