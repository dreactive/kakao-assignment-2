import {
  formatMonthTitle,
} from '../../utils/date'

function CalendarHeader({
  selectedDate,
  onNavigateWeek,
}) {

  return (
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
  )
}


export default CalendarHeader