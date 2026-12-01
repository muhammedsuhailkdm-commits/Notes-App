
import NoteCard from "./NoteCard"

function NoteList({
  notes,
  onEdit,
  onDelete,
  onArchive,
  onPin,
  selectedIds,
  onSelect
}) {

  if (notes.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-10">
        No notes found!
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onArchive={onArchive}
          onPin={onPin}
          selected={selectedIds.includes(note.id)}
          onSelect={onSelect}
        />
      ))}

    </div>
  )
}

export default NoteList
