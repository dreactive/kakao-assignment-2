import TodoItem from './TodoItem'
import TodoEmptyState from './TodoEmptyState'

function TodoList({
  todos,
  onDeleteTodo,
  onToggleComplete,
  onToggleEditMode,
  onSaveEditTodo,
}) {
  if (todos.length === 0) {
    return (
      <TodoEmptyState />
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
