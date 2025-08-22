import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  // fetch notes
  useEffect(() => {
    axios.get("http://localhost:5000/notes").then(res => setNotes(res.data));
  }, []);

  // add note
  const addNote = async () => {
    if (!text.trim()) return;
    const res = await axios.post("http://localhost:5000/notes", { text });
    setNotes([...notes, res.data]);
    setText("");
  };

  // delete note
  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/notes/${id}`);
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h1>Notes App 📝</h1>

      <input
        type="text"
        value={text}
        placeholder="Write a note..."
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addNote}>Add</button>

      <ul>
        {notes.map(note => (
          <li key={note.id}>
            {note.text}
            <button onClick={() => deleteNote(note.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
