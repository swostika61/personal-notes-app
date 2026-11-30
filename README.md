# Personal Notes App

React frontend + Node Express backend + PostgreSQL database. The code uses arrow functions and small modules, so each file has one simple job.

## How it works

```text
React screen
    |
    | Axios calls /api/notes
    v
Backend route -> Controller -> Service -> Repository -> PostgreSQL
```

- Route: chooses the URL.
- Controller: reads the request and sends the response.
- Service: checks the note rules.
- Repository: runs SQL queries.
- PostgreSQL: stores notes as rows in the `notes` table.

## Database

PostgreSQL runs as its own database server, separate from the backend. In Kubernetes it will run as its own pod from a StatefulSet, like your Todo app.

The table is named `notes` and has these columns:

```text
id | title | content | created_at | updated_at
```

The backend creates this table automatically when it starts, if the table is not there yet.

## Project structure

```text
personal-notes-app/
  backend/
    src/
      app.js
      server.js
      config/config.js
      database/database.js
      routes/noteRoutes.js
      controllers/noteController.js
      services/noteService.js
      repositories/noteRepository.js
      middleware/errorHandler.js
  frontend/
    src/
      App.jsx
      main.jsx
      styles.css
      api/notesApi.js
      hooks/useNotes.js
      components/
        NoteForm.jsx
        NoteList.jsx
        NoteCard.jsx
        SearchBar.jsx
```

## Docker and Kubernetes later

No Dockerfile and no Kubernetes YAML are included on purpose. You will write them yourself, step by step, using the PDF book.

- The backend Dockerfile will live in `backend/`.
- The frontend Dockerfile will live in `frontend/`.
- Every Kubernetes file will live in the separate `personal-notes-k8s` folder, outside this app folder.

The backend reads its settings from environment variables. In Kubernetes, a ConfigMap will supply the normal values and a Secret will supply the password:

```text
PORT         local default 5000
DB_HOST      local default localhost, in Kubernetes: postgres
DB_PORT      local default 5432
DB_NAME      local default notes_db
DB_USER      local default notes_user
DB_PASSWORD  local default notes_password, in Kubernetes: from Secret
```

The backend health address for Kubernetes probes is `/api/health`. The frontend already calls the relative address `/api/notes`, so the frontend container can pass API calls to the backend Service.

## Run the app on your laptop

You do not install PostgreSQL or psql on your laptop. Docker runs PostgreSQL for you, like your Todo project. The Docker settings create the user and the database automatically.

Step 1. Open Docker Desktop and wait until it is running.

Step 2. Run this one command in a terminal:

```bash
docker run --name notes-postgres -e POSTGRES_USER=notes_user -e POSTGRES_PASSWORD=notes_password -e POSTGRES_DB=notes_db -p 5432:5432 -v notes_pgdata:/var/lib/postgresql/data -d postgres:16
```

Step 3. Open the project in VS Code. Use two terminals.

### Terminal 1: backend

```bash
cd backend
npm install
npm run dev
```

Backend address: http://localhost:5000

### Terminal 2: frontend

```bash
cd frontend
npm install
npm run dev
```

Open the address Vite shows. It is usually http://localhost:5173

## Features

- Add a note
- Edit a note
- Delete a note
- Search notes by title or content
- Notes stay saved in PostgreSQL, so many backend pods can share the same notes when Kubernetes scales the backend

## API

```text
GET    /api/notes
GET    /api/notes/:id
POST   /api/notes
PUT    /api/notes/:id
DELETE /api/notes/:id
```

Example note body:

```json
{
  "title": "Shopping list",
  "content": "Milk, eggs, bread"
}
```
