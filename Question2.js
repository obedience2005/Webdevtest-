const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(express.json());

// initialize our SQL db
const db = new sqlite3.Database("./tasks.db");

// creating table
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            due_date TEXT NOT NULL,
            completed INTEGER DEFAULT 0
        )
    `);
});

// we check if a date string is valid
function isValidDate(dateString) {
    return !isNaN(Date.parse(dateString));
}


app.post("/tasks", (req, res) => {
    const { title, description, due_date } = req.body;


    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }

    if (!due_date || !isValidDate(due_date)) {
        return res.status(400).json({ error: "Valid due_date is required" });
    }

    const query = `INSERT INTO tasks (title, description, due_date) VALUES (?, ?, ?)`;

    db.run(query, [title, description, due_date], function (err) {
        if (err) {
            console.error("Error creating task:", err);
            return res.status(500).json({ error: "Failed to create task" });
        }

        // send back the newly created task
        res.status(201).json({
            id: this.lastID,
            title,
            description,
            due_date,
            completed: false
        });
    });
});

app.get("/tasks", (req, res) => {
    db.all("SELECT * FROM tasks", [], (err, rows) => {
        if (err) {
            console.error("Error fetching tasks:", err);
            return res.status(500).json({ error: "Failed to fetch tasks" });
        }
        res.json(rows);
    });
});


app.patch("/tasks/:id/complete", (req, res) => {
    const { id } = req.params;

    db.run("UPDATE tasks SET completed = 1 WHERE id = ?", [id], function (err) {
        if (err) {
            console.error("Error updating task:", err);
            return res.status(500).json({ error: "Failed to update task" });
        }

        if (this.changes === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json({ message: "Task marked as completed" });
    });
});


app.delete("/tasks/:id", (req, res) => {
    const { id } = req.params;

    db.run("DELETE FROM tasks WHERE id = ?", [id], function (err) {
        if (err) {
            console.error("Error deleting task:", err);
            return res.status(500).json({ error: "Failed to delete task" });
        }

        if (this.changes === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json({ message: "Task deleted successfully" });
    });
});

// then we fire things up
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
