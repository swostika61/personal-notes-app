// This file joins the small parts together.
// Search and editing choices live here. Note data lives in useNotes.
import { useMemo, useState } from "react";
import NoteForm from "./components/NoteForm.jsx";
import NoteList from "./components/NoteList.jsx";
import SearchBar from "./components/SearchBar.jsx";
import { useNotes } from "./hooks/useNotes.js";

const App = () => {
  const { notes, loading, error, addNote, editNote, removeNote } = useNotes();
  const [search, setSearch] = useState("");
  const [editingNote, setEditingNote] = useState(null);

  const visibleNotes = useMemo(() => {
    const word = search.trim().toLowerCase();
    if (!word) return notes;

    return notes.filter((note) => {
      return (
        note.title.toLowerCase().includes(word) ||
        note.content.toLowerCase().includes(word)
      );
    });
  }, [notes, search]);

  const handleSave = async (note) => {
    if (editingNote) {
      await editNote(editingNote.id, note);
      setEditingNote(null);
    } else {
      await addNote(note);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this note?");
    if (!confirmed) return;

    await removeNote(id);
    if (editingNote?.id === id) setEditingNote(null);
  };

  return (
    <main className="page">
      <header className="header">
        <div>
          <h1>Personal Notes</h1>
          <p>{notes.length} saved notes</p>
        </div>
        <SearchBar search={search} onSearchChange={setSearch} />
      </header>

      <NoteForm
        editingNote={editingNote}
        onSave={handleSave}
        onCancelEdit={() => setEditingNote(null)}
      />

      {loading && <p>Loading notes...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <NoteList
          notes={visibleNotes}
          onEdit={setEditingNote}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
};

export default App;
