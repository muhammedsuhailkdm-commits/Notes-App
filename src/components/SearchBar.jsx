
function SearchBar({
  search,
  setSearch,
  
}) {
  return (
    <div className="flex flex-wrap gap-3 my-5">

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 rounded-lg flex-1"
      />

    </div>
  )
}

export default SearchBar
