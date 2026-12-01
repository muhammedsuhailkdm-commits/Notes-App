
function Header({ filter, setFilter }) {
  return (
    <header className="bg-yellow-400 p-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        My Notes
      </h1>

      <div className="flex gap-3">
        <button onClick={() => setFilter("all")}>
          Notes
        </button>

        <button onClick={() => setFilter("active")}>
          Active
        </button>

        <button onClick={() => setFilter("archived")}>
          Archive
        </button>
      </div>
    </header>
  )
}

export default Header
