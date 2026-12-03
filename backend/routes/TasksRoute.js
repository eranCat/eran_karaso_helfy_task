const express = require("express");
const Task = require("../models/Task");
const router = express.Router();

const tasksList = [];
let nextId = 0;

// GET / api / tasks - Get all tasks
router.get("/", (req, res) => {
    res.status(200).json(tasksList);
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
        return res.status(400).json({ error: "description must be one of " + priorities });
    }

    const task = new Task({ id: ++nextId, title, description, priority });
    console.log(task);

    tasksList.push(task);

    res.status(201).json(task);
});

// PUT / api / tasks /: id - Update a task
// DELETE / api / tasks /: id - Delete a task
// PATCH / api / tasks /: id / toggle - Toggle task completion status

module.exports = router;