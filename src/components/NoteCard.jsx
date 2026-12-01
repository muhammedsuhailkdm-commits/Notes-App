
function NoteCard({
  note,
  onEdit,
  onDelete,
  onArchive,
  onPin,
  selected,
  onSelect
}) {

  return (
    <div className={`${note.color} p-4 rounded-xl shadow border`}>

      <div className="flex justify-between items-center mb-3">

        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect(note.id)}
        />

        <div className="flex gap-2">

          <button onClick={() => onPin(note.id)}>
            {note.pinned ? "Unpin" : "Pin"}
          </button>

          <button onClick={() => onEdit(note)}>
            Edit
          </button>

          <button
            onClick={() => onArchive(note.id)}
          >
            {note.archived ? "Unarchive" : "Archive"}
          </button>

          <button
            onClick={() => onDelete(note.id)}
            className="text-red-600"
          >
            Delete
          </button>

        </div>

      </div>

      <h2 className="text-lg font-bold mb-2">
        {note.title || "Untitled"}
      </h2>

      {note.list ? (
        <ul className={`list-disc list-inside whitespace-pre-wrap `}>
          {note.content.split("\n").map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      ) : (
        <p className={`whitespace-pre-wrap `}>
          {note.content}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mt-3">
        {note.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-white/70 px-2 py-1 rounded text-sm"
          >
            #{tag}
          </span>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Created: {new Date(note.createdAt).toLocaleString()}
      </p>

      <p className="text-xs text-gray-500">
        Updated: {new Date(note.updatedAt).toLocaleString()}
      </p>

    </div>
  )
}

export default NoteCard
