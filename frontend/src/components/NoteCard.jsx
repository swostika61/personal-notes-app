// This component shows one note.
const formatDate = (dateText) => {
  return new Date(dateText).toLocaleDateString();
};

const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <article className="note-card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <small>Updated {formatDate(note.updatedAt)}</small>

      <div className="card-actions">
        <button className="plain-button" type="button" onClick={() => onEdit(note)}>
          Edit
        </button>
        <button
          className="danger-button"
          type="button"
          onClick={() => onDelete(note.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default NoteCard;
