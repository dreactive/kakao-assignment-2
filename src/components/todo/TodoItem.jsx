import { useState } from 'react'
import TodoEditInput from './TodoEditInput'
import TodoItemActions from './TodoItemActions'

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
        <TodoEditInput editText={editText} setEditText={setEditText} handleSave={handleSave} />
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

      <TodoItemActions
      todo={todo}
      onDeleteTodo={onDeleteTodo}
      onToggleComplete={onToggleComplete}
      handleEditClick={handleEditClick} />
    </li>
  )
}

export default TodoItem
