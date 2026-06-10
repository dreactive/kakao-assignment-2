import { useMemo, useState } from 'react'
import { FILTER_TYPES, STORAGE_KEY } from '../constants/todo'
import { formatDateString } from '../utils/date'
import { getVisibleTodos } from '../utils/todo'
import { useLocalStorage } from './useLocalStorage'

function normalizeTodos(todos) {
  return todos.map((todo) => ({
    ...todo,
    isEditing: false,
  }))
}

export function useTodos(selectedDate) {
  const [todos, setTodos] = useLocalStorage(STORAGE_KEY, [], normalizeTodos)
  const [currentFilter, setCurrentFilter] = useState(FILTER_TYPES.ALL)
  const selectedDateString = formatDateString(selectedDate)

  const visibleTodos = useMemo(
    () => getVisibleTodos(todos, selectedDateString, currentFilter),
    [currentFilter, selectedDateString, todos],
  )

  function addTodo(text) {
    const trimmedText = text.trim()

    if (!trimmedText) {
      alert('할 일을 입력해주세요!')
      return false
    }

    setTodos((currentTodos) => [
      ...currentTodos,
      {
        id: Date.now(),
        text: trimmedText,
        completed: false,
        isEditing: false,
        date: selectedDateString,
      },
    ])

    return true
  }

  function deleteTodo(id) {
    if (!confirm('해당 TODO를 삭제하시겠습니까?')) {
      return
    }

    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  function toggleComplete(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
              isEditing: false,
            }
          : todo,
      ),
    )
  }

  function toggleEditMode(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: !todo.isEditing } : todo,
      ),
    )
  }

  function saveEditTodo(id, text) {
    const trimmedText = text.trim()

    if (!trimmedText) {
      alert('수정할 내용을 입력해주세요!')
      return false
    }

    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: trimmedText,
              isEditing: false,
            }
          : todo,
      ),
    )

    return true
  }

  return {
    todos,
    visibleTodos,
    currentFilter,
    setCurrentFilter,
    addTodo,
    deleteTodo,
    toggleComplete,
    toggleEditMode,
    saveEditTodo,
  }
}
