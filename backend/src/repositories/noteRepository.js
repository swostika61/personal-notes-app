// This file runs SQL queries on the PostgreSQL notes table.
// It does not know about Express, routes, or the screen.
import { pool } from "../database/database.js";

// Database columns use names like created_at.
// React uses names like createdAt, so this small function converts them.
const mapNote = (row) => {
  if (!row) return null;

  return {
    id: row.id,
    title: row.title,
    content: row.content,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
};

export const findAllNotes = async (search = "") => {
  const word = search.trim();

  if (word) {
    const result = await pool.query(
      `
        SELECT * FROM notes
        WHERE title ILIKE $1 OR content ILIKE $1
        ORDER BY updated_at DESC
      `,
      [`%${word}%`]
    );
    return result.rows.map(mapNote);
  }

  const result = await pool.query(
    "SELECT * FROM notes ORDER BY updated_at DESC"
  );
  return result.rows.map(mapNote);
};

export const findNoteById = async (id) => {
  const result = await pool.query("SELECT * FROM notes WHERE id = $1", [id]);
  return mapNote(result.rows[0]);
};

export const insertNote = async (note) => {
  const result = await pool.query(
    `
      INSERT INTO notes (id, title, content, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `,
    [note.id, note.title, note.content, note.createdAt, note.updatedAt]
  );

  return mapNote(result.rows[0]);
};

export const updateNoteRecord = async (note) => {
  const result = await pool.query(
    `
      UPDATE notes
      SET title = $1, content = $2, updated_at = $3
      WHERE id = $4
      RETURNING *
    `,
    [note.title, note.content, note.updatedAt, note.id]
  );

  return mapNote(result.rows[0]);
};

export const deleteNoteRecord = async (id) => {
  const result = await pool.query("DELETE FROM notes WHERE id = $1", [id]);
  return result.rowCount > 0;
};
