
const express = require("express");

const app = express();

const greeting = process.env.GREETING || "Hello from your deployed app!";

// Allows the server to receive JSON data
app.use(express.json());

// Store notes while the server is running
const notes = [];

// Home route
app.get("/", (req, res) => {
    res.send("My Node.js application is running!");
});

// Practice 9: GET request
app.get("/api/message", (req, res) => {
    res.json({
        message: greeting
    });
});

// Practice 10: POST request
app.post("/api/notes", (req, res) => {
    const { name, note } = req.body;

    // Check that both fields are provided
    if (!name || !note) {
        return res.status(400).json({
            error: "Name and note are required."
        });
    }

    // Save the note
    const newNote = {
        name: name,
        note: note
    };

    notes.push(newNote);

    res.status(201).json({
        message: "Note saved successfully!",
        note: newNote
    });
});

// Start the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
