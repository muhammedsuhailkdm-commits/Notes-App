
import { useEffect, useState } from "react"
import ColorPicker from "./ColorPicker"

function NoteForm({ onSave, editingNote, onCancel }) {

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [tags, setTags] = useState("")
  const [color, setColor] = useState("bg-white")
 
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title)
      setContent(editingNote.content)
      setTags(editingNote.tags.join(", "))
      setColor(editingNote.color)
     
    } else {
      resetForm()
    }
  }, [editingNote])

  function resetForm() {
    setTitle("")
    setContent("")
    setTags("")
    setColor("bg-white")
   
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (content.trim() === "") {
      alert("Content is required!")
      return
    }

    onSave({
      title: title.trim(),
      content: content.trim(),
      tags: tags.split(",").map(tag => tag.trim()).filter(tag => tag !== ""),
      color
    
    })

    resetForm()
  }

  return (
    <form
      onSubmit={handleSubmit}
      
      className="bg-white p-5 rounded-xl shadow-md mb-6"
    >

      <input
        type="text"
        placeholder="Title (optional)"
        value={title}
        maxLength={100}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-3 rounded mb-3"
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        maxLength={2000}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border p-3 rounded min-h-32"
      />

      <p className="text-sm text-gray-500 text-right">
        {content.length}/2000
      </p>

     
      <ColorPicker
        selectedColor={color}
        setSelectedColor={setColor}
      />

     

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-blue-500 text-white px-5 py-2 rounded"
        >
          {editingNote ? "Update Note" : "Add Note"}
        </button>

        {editingNote && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 px-5 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>

    </form>
  )
}

export default NoteForm
