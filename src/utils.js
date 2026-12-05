export const formatHours = (value) => {
  const hours = Math.floor(value)
  const minutes = Math.round((value - hours) * 60)

  if (hours === 0) return `${minutes} minutes`
  if (minutes === 0) return `${hours} ${hours === 1 ? 'hour' : 'hours'}`
  return `${hours}h ${minutes}m`
}

export const toDateInputValue = (date) => {
  const localDate = new Date(date)
  localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset())
  return localDate.toISOString().slice(0, 10)
}

export const isValidDeadline = (deadline) => {
  if (!deadline) return false

  const dueDate = new Date(`${deadline}T00:00:00`)
  return !Number.isNaN(dueDate.getTime())
}

export const getDaysRemaining = (deadline) => {
  if (!isValidDeadline(deadline)) return 0

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dueDate = new Date(`${deadline}T00:00:00`)

  const millisecondsPerDay = 1000 * 60 * 60 * 24

  return Math.max(0, Math.round((dueDate - today) / millisecondsPerDay) + 1)
}
