import { FILTER_TYPES } from '../constants/todo'

export function getTodosByDate(todos, dateString) {
  return todos.filter((todo) => todo.date === dateString)
}

export function getTodosByFilter(todos, filter) {
  if (filter === FILTER_TYPES.ACTIVE) {
    return todos.filter((todo) => !todo.completed)
  }

  if (filter === FILTER_TYPES.COMPLETED) {
    return todos.filter((todo) => todo.completed)
  }

  return todos
}

export function getVisibleTodos(todos, dateString, filter) {
  return getTodosByFilter(getTodosByDate(todos, dateString), filter)
}

export function getTodoCountByDate(todos, dateString) {
  return getTodosByDate(todos, dateString).length
}
