import { WEEK_LABELS } from '../../constants/todo'
import { getTodoCountByDate } from '../../utils/todo'

function WeekDayButton({
  dateString,
  dayClassNames,
  onSelectDate,
  date,
  selectedDateString,
  todayString,
  todos,
  index,
}) {
  return (
    <button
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
}


export default WeekDayButton