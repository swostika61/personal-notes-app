// This component shows the list of notes.
import NoteCard from "./NoteCard.jsx";

const NoteList = ({ notes, onEdit, onDelete }) => {
  if (notes.length === 0) {
    return <p className="empty-text">No notes found. Add your first note.</p>;
  }

  return (
    <section className="note-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
};

export default NoteList;
