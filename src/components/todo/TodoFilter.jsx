import { FILTER_LABELS, FILTER_TYPES } from '../../constants/todo'

function TodoFilter({ currentFilter, onChangeFilter }) {
  return (
    <div
      className="mb-6 flex gap-1 border-b border-[#edf2f7] pb-2"
      role="tablist"
      aria-label="Todo 상태 필터"
    >
      {Object.values(FILTER_TYPES).map((filter) => (
        <button
          key={filter}
          type="button"
          className={`relative flex-1 border-0 bg-transparent py-2.5 text-sm transition-colors hover:text-[#4a5568] ${
            currentFilter === filter
              ? 'font-bold text-[#672be0] after:absolute after:bottom-[-9px] after:left-0 after:h-0.5 after:w-full after:bg-[#672be0] after:content-[""]'
              : 'font-medium text-[#a0aec0]'
          }`}
          onClick={() => onChangeFilter(filter)}
          role="tab"
          aria-selected={currentFilter === filter}
        >
          {FILTER_LABELS[filter]}
        </button>
      ))}
    </div>
  )
}

export default TodoFilter
