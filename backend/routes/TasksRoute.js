const express = require("express");
const router = express.Router();

const tasksList = [];

// GET / api / tasks - Get all tasks
router.get("/", (req, res) => {
    res.status(200).json(tasksList);
});

// POST / api / tasks - Create a new task
// PUT / api / tasks /: id - Update a task
// DELETE / api / tasks /: id - Delete a task
// PATCH / api / tasks /: id / toggle - Toggle task completion status

module.exports = router;