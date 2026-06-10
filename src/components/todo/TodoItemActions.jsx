

const TodoItemActions = ({
  todo,
  onDeleteTodo,
  onToggleComplete,
  handleEditClick,
}) => {
  return (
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
  )
}

export default TodoItemActions