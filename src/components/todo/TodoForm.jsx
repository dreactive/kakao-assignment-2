import { useRef, useState } from 'react'

function TodoForm({ onAddTodo }) {
  const [todoText, setTodoText] = useState('')
  const inputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()

    const isAdded = onAddTodo(todoText)

    if (isAdded) {
      setTodoText('')
      inputRef.current?.focus()
    }
  }

  return (
    <form
      className="mb-4 flex gap-2 max-[520px]:flex-col"
      onSubmit={handleSubmit}
    >
      <input
        ref={inputRef}
        type="text"
        className="min-w-0 flex-1 rounded-lg border border-[#e2e8f0] px-4 py-[13px] text-[15px] outline-none transition-colors focus:border-[#672be0]"
        value={todoText}
        onChange={(event) => setTodoText(event.target.value)}
        placeholder="할 일을 입력하세요..."
        autoComplete="off"
      />
      <button
        type="submit"
        className="shrink-0 rounded-lg border-0 bg-[#672be0] px-[19px] py-[13px] text-[15px] font-semibold text-white transition-opacity hover:opacity-90 max-[520px]:w-full"
      >
        추가
      </button>
    </form>
  )
}

export default TodoForm
