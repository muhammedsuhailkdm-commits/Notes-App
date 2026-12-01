
import { useEffect, useState } from "react"


import Header from "./components/Header"
import NoteForm from "./components/NoteForm"
import SearchBar from "./components/SearchBar"
import NoteList from "./components/NoteList"

function App() {

  const [notes, setNotes] = useState([])
  const [editingNote, setEditingNote] = useState(null)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [sort, setSort] = useState("date")
  const [selectedIds, setSelectedIds] = useState([])
  const [loading, setLoading] = useState(true)

  // Load notes from localStorage

  useEffect(() => {
    const savedNotes = localStorage.getItem("notes")

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }

    setLoading(false)
  }, [])

  // Save notes to localStorage

  useEffect(() => {
    if (!loading) {
      localStorage.setItem("notes", JSON.stringify(notes))
    }
  }, [notes, loading])

  // Add and Update Note

  function saveNote(data) {

    const duplicate = notes.some((note) =>
      note.id !== editingNote?.id &&
      note.title.toLowerCase() === data.title.toLowerCase() &&
      note.content.toLowerCase() === data.content.toLowerCase()
    )

    if (duplicate) {
      alert("This note already exists!")
      return false
    }

    if (editingNote) {

      setNotes(notes.map((note) =>
        note.id === editingNote.id
          ? {
              ...note,
              ...data,
              updatedAt: new Date().toISOString()
            }
          : note
      ))

      setEditingNote(null)

    } else {

      const newNote = {
        ...data,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        archived: false,
        pinned: false
      }

      setNotes([...notes, newNote])
    }

    return true
  }

  // Delete Note

  function deleteNote(id) {

    if (window.confirm("Are you sure you want to delete this note?")) {
      setNotes(notes.filter((note) => note.id !== id))
      setSelectedIds(selectedIds.filter((item) => item !== id))
    }
  }

  // Archive Note

  function archiveNote(id) {
    setNotes(notes.map((note) =>
      note.id === id
        ? { ...note, archived: !note.archived }
        : note
    ))
  } 

  // Pin Note

  function pinNote(id) {
    setNotes(notes.map((note) =>
      note.id === id
        ? { ...note, pinned: !note.pinned }
        : note
    ))
  }

  // Select Notes

  function selectNote(id) {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id))
    } else {
      setSelectedIds([...selectedIds, id])
    }
  }

  // Bulk Delete

  function deleteSelected() {

    if (selectedIds.length === 0) return

    if (window.confirm("Delete selected notes?")) {
      setNotes(notes.filter((note) => !selectedIds.includes(note.id)))
      setSelectedIds([])
    }
  }

  // Search, Filter and Sort

  const filteredNotes = notes
    .filter((note) => {

      const matchesSearch =
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase()) ||
        note.tags.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase())
        )

      const matchesFilter =
        filter === "all" ||
        (filter === "active" && !note.archived) ||
        (filter === "archived" && note.archived)

      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {

      if (a.pinned !== b.pinned) {
        return Number(b.pinned) - Number(a.pinned)
      }

      if (sort === "title") {
        return a.title.localeCompare(b.title)
      }

      if (sort === "color") {
        return a.color.localeCompare(b.color)
      }

      return new Date(b.updatedAt) - new Date(a.updatedAt)
    })

  if (loading) {
    return <p className="text-center mt-10">Loading notes...</p>
  }

  return (
    
    
    
    <div className="min-h-screen bg-gray-100">
      

      <Header
        filter={filter}
        setFilter={setFilter}
      />

      <main className="max-w-6xl mx-auto p-5">

        <NoteForm
          onSave={saveNote}
          editingNote={editingNote}
          onCancel={() => setEditingNote(null)}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
        />

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-xl font-bold">
            {filter === "archived" ? "Archived Notes" : "My Notes"}
          </h2>

          <button
            onClick={deleteSelected}
            disabled={selectedIds.length === 0}
            className="bg-red-500 text-white px-4 py-2 rounded disabled:opacity-40"
          >
            Delete Selected ({selectedIds.length})
          </button>

        </div>

        <NoteList
          notes={filteredNotes}
          onEdit={setEditingNote}
          onDelete={deleteNote}
          onArchive={archiveNote}
          onPin={pinNote}
          selectedIds={selectedIds}
          onSelect={selectNote}
        />

      </main>

    </div>
  )
}

export default App
