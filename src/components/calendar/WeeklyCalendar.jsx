import {
  formatDateString,
  getCurrentWeekDays,
} from '../../utils/date'

import CalendarHeader from './CalendarHeader'
import WeekDayButton from './WeekDayButton'

function WeeklyCalendar({
  todos,
  selectedDate,
  onSelectDate,
  onNavigateWeek,
}) {
  const weekDays = getCurrentWeekDays(selectedDate)
  const todayString = formatDateString(new Date())
  const selectedDateString = formatDateString(selectedDate)

  return (
    <section
      className="mb-6 rounded-xl bg-[#f8f9fa] p-4 max-[520px]:p-3"
      aria-label="주간 Todo 달력"
    >
      <CalendarHeader selectedDate={selectedDate} onNavigateWeek={onNavigateWeek} />

      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((date, index) => {
          const dateString = formatDateString(date)
          const dayClassNames = [
            'flex min-h-[78px] min-w-0 flex-col items-center justify-center rounded-lg border px-0.5 py-[9px] transition-colors hover:bg-[#f1f3f5] max-[520px]:min-h-[72px]',
            dateString === todayString
              ? 'border-[#672be0] text-[#672be0]'
              : 'border-[#edf2f7]',
            dateString === selectedDateString
              ? 'border-[#672be0] bg-[#672be0] text-white hover:bg-[#672be0]'
              : 'bg-white',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <WeekDayButton
            key={dateString}
            dateString={dateString}
            dayClassNames={dayClassNames}
            onSelectDate={onSelectDate}
            date={date}
            selectedDateString={selectedDateString}
            todayString={todayString}
            todos={todos}
            index={index}
            />
          )
        })}
      </div>
    </section>
  )
}

export default WeeklyCalendar
