const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Dummy database
let notes = [
  { id: 1, text: "Learn Node.js" },
  { id: 2, text: "Practice React" }
];

// Get all notes
app.get("/notes", (req, res) => {
  res.json(notes);
});

// Add new note
app.post("/notes", (req, res) => {
  const { text } = req.body;
  const newNote = { id: Date.now(), text };
  notes.push(newNote);
  res.status(201).json(newNote);
});

// Delete note
app.delete("/notes/:id", (req, res) => {
  const { id } = req.params;
  notes = notes.filter(note => note.id !== parseInt(id));
  res.json({ message: "Note deleted" });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
