
const colors = [
  "bg-white",
  "bg-yellow-100",
  "bg-red-100",
  "bg-green-100",
  "bg-blue-100",
  "bg-purple-100"
]

function ColorPicker({ selectedColor, setSelectedColor }) {
  return (
    <div className="flex gap-3 my-3 flex-wrap">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => setSelectedColor(color)}
          className={`${color} w-8 h-8 rounded-full border-2 ${
            selectedColor === color
              ? "border-black"
              : "border-gray-300"
          }`}
          aria-label={color}
        />
      ))}
    </div>
  )
}

export default ColorPicker
 