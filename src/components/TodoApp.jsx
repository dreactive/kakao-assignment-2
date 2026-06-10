import { useState } from 'react'
import { moveDateByWeeks } from '../utils/date'
import { useTodos } from '../hooks/useTodos'
import DailyTodoView from './todo/DailyTodoView'
import WeeklyCalendar from './calendar/WeeklyCalendar'

function TodoApp() {
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const todoState = useTodos(selectedDate)

  function handleNavigateWeek(weekOffset) {
    setSelectedDate((currentDate) => moveDateByWeeks(currentDate, weekOffset))
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f9fa] px-4 py-8 max-[520px]:items-stretch max-[520px]:p-4">
      <section
        className="w-full max-w-[480px] rounded-2xl bg-white px-8 py-10 shadow-[0_8px_24px_rgba(0,0,0,0.04)] max-[520px]:px-[18px] max-[520px]:py-7"
        aria-labelledby="app-title"
      >
        <h1
          id="app-title"
          className="mb-6 text-center text-[29px] leading-[1.2] font-bold text-[#1a1a1a]"
        >
          Todo List
        </h1>
        <WeeklyCalendar
          todos={todoState.todos}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onNavigateWeek={handleNavigateWeek}
        />
        <DailyTodoView selectedDate={selectedDate} {...todoState} />
      </section>
    </main>
  )
}

export default TodoApp
