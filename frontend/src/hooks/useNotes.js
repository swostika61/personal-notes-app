// This hook keeps note state in one place.
// App.jsx uses it, so App.jsx stays short and easy to read.
import { useEffect, useState } from "react";
import {
  fetchNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../api/notesApi.js";

export const useNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchNotes();
      setNotes(data);
    } catch (err) {
      setError("Could not load notes. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const addNote = async (note) => {
    const savedNote = await createNote(note);
    setNotes((currentNotes) => [savedNote, ...currentNotes]);
  };

  const editNote = async (id, note) => {
    const savedNote = await updateNote(id, note);
    setNotes((currentNotes) =>
      currentNotes.map((item) => (item.id === id ? savedNote : item))
    );
  };

  const removeNote = async (id) => {
    await deleteNote(id);
    setNotes((currentNotes) => currentNotes.filter((item) => item.id !== id));
  };

  return { notes, loading, error, addNote, editNote, removeNote };
};
