import TodoItem from './TodoItem'

function TodoList({
  todos,
  onDeleteTodo,
  onToggleComplete,
  onToggleEditMode,
  onSaveEditTodo,
}) {
  if (todos.length === 0) {
    return (
      <p className="m-0 rounded-lg border border-dashed border-[#d9e0e9] bg-[#f8f9fa] px-3 py-[18px] text-center text-sm text-[#718096]">
        표시할 Todo가 없습니다.
      </p>
    )
  }

  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDeleteTodo={onDeleteTodo}
          onToggleComplete={onToggleComplete}
          onToggleEditMode={onToggleEditMode}
          onSaveEditTodo={onSaveEditTodo}
        />
      ))}
    </ul>
  )
}

export default TodoList
