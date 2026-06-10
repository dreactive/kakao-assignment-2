export function formatDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function formatMonthTitle(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')

  return `${year}. ${month}`
}

export function getCurrentWeekDays(baseDate) {
  const day = baseDate.getDay()
  const distanceToMonday = day === 0 ? -6 : 1 - day
  const monday = new Date(baseDate)

  monday.setDate(baseDate.getDate() + distanceToMonday)

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)
    return date
  })
}

export function moveDateByWeeks(date, weekOffset) {
  const nextDate = new Date(date)
  nextDate.setDate(date.getDate() + weekOffset * 7)
  return nextDate
}
