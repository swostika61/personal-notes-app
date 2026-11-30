// This file connects to PostgreSQL and creates the notes table.
// In Kubernetes, PostgreSQL runs as its own pod from a StatefulSet,
// and the backend reaches it through the postgres Service.
import pg from "pg";
import { config } from "../config/config.js";

const { Pool } = pg;

export const pool = new Pool(config.database);

export const prepareDatabase = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL
    )
  `);

  // Add one welcome note the first time the table is empty.
  const countResult = await pool.query("SELECT COUNT(*) AS count FROM notes");

  if (Number(countResult.rows[0].count) === 0) {
    const now = new Date().toISOString();
    await pool.query(
      `
        INSERT INTO notes (id, title, content, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5)
      `,
      [
        "welcome-note",
        "Welcome to your notes",
        "Write your first note here. You can create, edit, search, and delete notes.",
        now,
        now,
      ]
    );
  }
};
