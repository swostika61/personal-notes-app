// This component shows the form for a new note or an edited note.
import { useEffect, useState } from "react";

const NoteForm = ({ editingNote, onSave, onCancelEdit }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle("");
      setContent("");
    }
    setFormError("");
  }, [editingNote]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      setFormError("Please add a title and some content.");
      return;
    }

    try {
      await onSave({ title: title.trim(), content: content.trim() });
      setTitle("");
      setContent("");
      setFormError("");
    } catch (error) {
      setFormError(error.message);
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>{editingNote ? "Edit note" : "New note"}</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <textarea
        placeholder="Write your note..."
        rows="5"
        value={content}
        onChange={(event) => setContent(event.target.value)}
      />

      {formError && <p className="error-text">{formError}</p>}

      <div className="form-actions">
        <button className="primary-button" type="submit">
          {editingNote ? "Save changes" : "Add note"}
        </button>

        {editingNote && (
          <button className="plain-button" type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;
