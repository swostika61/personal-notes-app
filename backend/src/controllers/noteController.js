// This file connects HTTP requests to the service.
// It reads req, calls the service, and sends res.
// Express 5 sends async errors to errorHandler automatically.
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "../services/noteService.js";

export const listNotes = async (req, res) => {
  const notes = await getAllNotes(req.query.search || "");
  res.json({ data: notes });
};

export const showNote = async (req, res) => {
  const note = await getNoteById(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found." });
  res.json({ data: note });
};

export const addNote = async (req, res) => {
  const note = await createNote(req.body);
  res.status(201).json({ data: note });
};

export const editNote = async (req, res) => {
  const note = await updateNote(req.params.id, req.body);
  if (!note) return res.status(404).json({ error: "Note not found." });
  res.json({ data: note });
};

export const removeNote = async (req, res) => {
  const deleted = await deleteNote(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Note not found." });
  res.json({ message: "Note deleted." });
};
