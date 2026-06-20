const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/tasks", (req, res) => {
    db.all("SELECT * FROM Tasks", [], (err, rows) => {
        res.json(rows);
    });
});

app.post("/tasks", (req, res) => {
    db.run(
        "INSERT INTO Tasks(TaskName) VALUES(?)",
        [req.body.task]
    );

    res.json({ message: "Added" });
});

app.listen(5000, () => {
    console.log("Server Running");
});