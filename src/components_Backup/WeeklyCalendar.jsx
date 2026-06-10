import { WEEK_LABELS } from '../constants/todo'
import {
  formatDateString,
  formatMonthTitle,
  getCurrentWeekDays,
} from '../utils/date'
import { getTodoCountByDate } from '../utils/todo'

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
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          className="h-[34px] w-[34px] rounded-md border-0 bg-transparent p-0 text-[19px] font-bold text-[#672be0] transition-colors hover:bg-[#edf2f7]"
          onClick={() => onNavigateWeek(-1)}
          aria-label="이전 주"
        >
          &lt;
        </button>
        <h2 className="m-0 text-lg leading-[1.2] font-semibold text-[#4a5568]">
          {formatMonthTitle(selectedDate)}
        </h2>
        <button
          type="button"
          className="h-[34px] w-[34px] rounded-md border-0 bg-transparent p-0 text-[19px] font-bold text-[#672be0] transition-colors hover:bg-[#edf2f7]"
          onClick={() => onNavigateWeek(1)}
          aria-label="다음 주"
        >
          &gt;
        </button>
      </div>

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
            <button
              key={dateString}
              type="button"
              className={dayClassNames}
              onClick={() => onSelectDate(date)}
            >
              <span
                className={`mb-1 text-xs font-medium ${
                  dateString === selectedDateString
                    ? 'text-white'
                    : 'text-[#a0aec0]'
                }`}
              >
                {WEEK_LABELS[index]}
              </span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[15px] font-semibold ${
                  dateString === selectedDateString
                    ? 'text-white'
                    : dateString === todayString
                      ? 'text-[#672be0]'
                      : 'text-[#2d3748]'
                }`}
              >
                {date.getDate()}
              </span>
              <span
                className={`mt-1 min-w-4 rounded-[10px] px-[5px] py-px text-[11px] leading-[1.3] ${
                  dateString === selectedDateString
                    ? 'bg-white/20 text-white'
                    : 'bg-[#edf2f7] text-[#718096]'
                }`}
              >
                {getTodoCountByDate(todos, dateString)}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default WeeklyCalendar
