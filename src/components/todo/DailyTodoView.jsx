import { formatDateString } from '../../utils/date'
import TodoFilter from './TodoFilter'
import TodoForm from './TodoForm'
import TodoList from './TodoList'

function DailyTodoView({
  selectedDate,
  visibleTodos,
  currentFilter,
  setCurrentFilter,
  addTodo,
  deleteTodo,
  toggleComplete,
  toggleEditMode,
  saveEditTodo,
}) {
  return (
    <section aria-label={`${formatDateString(selectedDate)} 할 일`}>
      <TodoForm onAddTodo={addTodo} />
      <TodoFilter
        currentFilter={currentFilter}
        onChangeFilter={setCurrentFilter}
      />
      <TodoList
        todos={visibleTodos}
        onDeleteTodo={deleteTodo}
        onToggleComplete={toggleComplete}
        onToggleEditMode={toggleEditMode}
        onSaveEditTodo={saveEditTodo}
      />
    </section>
  )
}

export default DailyTodoView
