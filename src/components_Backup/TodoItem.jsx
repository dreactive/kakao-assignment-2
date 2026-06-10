import { useState } from 'react'

function TodoItem({
  todo,
  onDeleteTodo,
  onToggleComplete,
  onToggleEditMode,
  onSaveEditTodo,
}) {
  const [editText, setEditText] = useState(todo.text)

  function handleSave() {
    onSaveEditTodo(todo.id, editText)
  }

  function handleEditClick() {
    if (todo.isEditing) {
      handleSave()
      return
    }

    setEditText(todo.text)
    onToggleEditMode(todo.id)
  }

  return (
    <li
      className={`flex items-center justify-between gap-2.5 rounded-lg border border-[#edf2f7] px-4 py-[13px] transition-colors max-[520px]:flex-col max-[520px]:items-stretch ${
        todo.completed ? 'bg-[#f8f9fa]' : 'bg-[#fdfdfd]'
      }`}
    >
      {todo.isEditing ? (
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
      ) : (
        <span
          className={`mr-1 min-w-0 flex-1 text-[15px] [overflow-wrap:anywhere] ${
            todo.completed
              ? 'text-[#a0aec0] line-through'
              : 'text-[#2d3748]'
          }`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex shrink-0 gap-1 max-[520px]:justify-end">
      {!todo.isEditing && (
        <button
          type="button"
          className={`rounded border-0 px-2.5 py-1.5 text-[13px] transition-colors ${
            todo.completed
              ? 'bg-[#672be0] text-white'
              : 'bg-[#edf2f7] text-[#4a5568] hover:bg-[#e2e8f0]'
          }`}
          onClick={() => onToggleComplete(todo.id)}
        >
          {todo.completed ? '취소' : '완료'}
        </button>
      )}

        {!todo.completed && (
          <button
            type="button"
            className="rounded border-0 bg-[#edf2f7] px-2.5 py-1.5 text-[13px] text-[#4a5568] transition-colors hover:bg-[#e2e8f0]"
            onClick={handleEditClick}
          >
            {todo.isEditing ? '저장' : '수정'}
          </button>
        )}

        {!todo.completed && !todo.isEditing && (
          <button
            type="button"
            className="rounded border-0 bg-[#edf2f7] px-2.5 py-1.5 text-[13px] text-[#4a5568] transition-colors hover:bg-[#fed7d7] hover:text-[#e53e3e]"
            onClick={() => onDeleteTodo(todo.id)}
          >
            삭제
          </button>
        )}
      </div>
    </li>
  )
}

export default TodoItem
