// This file has the note rules.
// Example rule: a note must have a title and some content.
import { randomUUID } from "node:crypto";
import {
  findAllNotes,
  findNoteById,
  insertNote,
  updateNoteRecord,
  deleteNoteRecord,
} from "../repositories/noteRepository.js";

const badRequest = (message) =>
  Object.assign(new Error(message), { statusCode: 400 });

const cleanNoteInput = (input) => {
  const title = String(input.title || "").trim();
  const content = String(input.content || "").trim();

  if (!title) throw badRequest("Title is required.");
  if (!content) throw badRequest("Content is required.");
  if (title.length > 100) throw badRequest("Title must be 100 characters or less.");
  if (content.length > 5000) throw badRequest("Content must be 5000 characters or less.");

  return { title, content };
};

export const getAllNotes = async (search = "") => {
  return findAllNotes(search);
};

export const getNoteById = async (id) => {
  return findNoteById(id);
};

export const createNote = async (input) => {
  const cleanInput = cleanNoteInput(input);
  const now = new Date().toISOString();

  const newNote = {
    id: randomUUID(),
    title: cleanInput.title,
    content: cleanInput.content,
    createdAt: now,
    updatedAt: now,
  };

  return insertNote(newNote);
};

export const updateNote = async (id, input) => {
  const cleanInput = cleanNoteInput(input);

  return updateNoteRecord({
    id,
    title: cleanInput.title,
    content: cleanInput.content,
    updatedAt: new Date().toISOString(),
  });
};

export const deleteNote = async (id) => {
  return deleteNoteRecord(id);
};
