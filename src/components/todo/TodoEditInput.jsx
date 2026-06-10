const TodoEditInput = ({
  editText,
  setEditText,
  handleSave,
}) => {
  return (
    <input
      type="text"
      className="mr-1 min-w-0 flex-1 rounded border border-[#672be0] px-2.5 py-1.5 text-[15px] outline-none"
      value={editText}
      onChange={(event) => setEditText(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          handleSave()
        }
      }}
      autoFocus
    />
  )
}

export default TodoEditInput