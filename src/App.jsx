
import { useMemo, useState } from 'react'

const formatHours = (value) => {
  const hours = Math.floor(value)
  const minutes = Math.round((value - hours) * 60)

  if (hours === 0) return `${minutes} minutes`
  if (minutes === 0) return `${hours} ${hours === 1 ? 'hour' : 'hours'}`
  return `${hours}h ${minutes}m`
}

const toDateInputValue = (date) => {
  const localDate = new Date(date)
  localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset())
  return localDate.toISOString().slice(0, 10)
}

const getDaysRemaining = (deadline) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dueDate = new Date(`${deadline}T00:00:00`)
  const millisecondsPerDay = 1000 * 60 * 60 * 24

  return Math.max(0, Math.round((dueDate - today) / millisecondsPerDay) + 1)
}

function App() {
  const [goal, setGoal] = useState('')
  const [requiredHours, setRequiredHours] = useState('8')
  const [deadline, setDeadline] = useState(() => {
    const nextWeek = new Date()
    nextWeek.setDate(nextWeek.getDate() + 7)
    return toDateInputValue(nextWeek)
  })
  const [dailyHours, setDailyHours] = useState('2')
  const [resultVisible, setResultVisible] = useState(false)

  const plan = useMemo(() => {
    const totalHours = Math.max(0, Number(requiredHours) || 0)
    const availableHours = Math.max(0, Number(dailyHours) || 0)
    const daysRemaining = getDaysRemaining(deadline)
    const daysIfDelayed = Math.max(0, daysRemaining - 1)
    const hoursPerDayNow = daysRemaining ? totalHours / daysRemaining : 0
    const hoursPerDayLater = daysIfDelayed ? totalHours / daysIfDelayed : null
    const availableNow = daysRemaining * availableHours
    const availableLater = daysIfDelayed * availableHours
    const fitsNow = totalHours <= availableNow
    const fitsLater = totalHours <= availableLater

    return {
      availableLater,
      availableNow,
      availableHours,
      daysIfDelayed,
      daysRemaining,
      fitsLater,
      fitsNow,
      hoursPerDayLater,
      hoursPerDayNow,
      totalHours,
    }
  }, [dailyHours, deadline, requiredHours])

  const calculate = (event) => {
    event.preventDefault()
    setResultVisible(true)
  }

  const reset = () => {
    setGoal('')
    setRequiredHours('8')
    setDailyHours('2')
    setResultVisible(false)
  }

  return (
    <main className="min-h-screen bg-[#f8f7f2] px-5 py-10 text-slate-900 sm:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-5xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="max-w-md">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5 text-sm font-semibold text-amber-800">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            A tiny reality check
          </div>
          <h1 className="font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-slate-950 sm:text-6xl">
            The procrastination calculator.
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-8 text-slate-600">
            Map the work time still available for a goal—and see what one more day of waiting changes.
          </p>
          <p className="mt-8 text-sm font-medium text-slate-500">
            Planning snapshot only. It cannot predict whether you will finish.
          </p>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.38)] sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Make the time visible</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">Plan your next goal.</h2>
            </div>
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-100 text-2xl" aria-hidden="true">⏳</div>
          </div>

          <form className="mt-8 space-y-4" onSubmit={calculate}>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Your goal</span>
              <input
                type="text"
                value={goal}
                onChange={(event) => setGoal(event.target.value)}
                placeholder="Finish the presentation, study for the exam…"
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Estimated hours required</span>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={requiredHours}
                  onChange={(event) => setRequiredHours(event.target.value)}
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Deadline</span>
                <input
                  type="date"
                  value={deadline}
                  onChange={(event) => setDeadline(event.target.value)}
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Available work time each day</span>
              <input
                type="number"
                min="0"
                step="0.5"
                value={dailyHours}
                onChange={(event) => setDailyHours(event.target.value)}
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
              />
            </label>

            <button type="submit" className="mt-2 flex h-14 w-full items-center justify-center rounded-2xl bg-slate-950 px-5 font-semibold text-white transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-200 active:scale-[0.99]">
              Show my time plan
            </button>
          </form>

          {resultVisible && (
            <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50 p-5" aria-live="polite">
              {plan.daysRemaining === 0 ? (
                <p className="text-lg font-semibold leading-7 text-slate-950">That deadline has already passed. Choose a future deadline to map the available work time.</p>
              ) : (
                <>
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-800">Your time plan</p>
                  <p className="mt-2 text-xl font-semibold leading-7 text-slate-950">
                    {goal.trim() ? `For “${goal.trim()},”` : 'For this goal,'} you have <span className="text-teal-800">{plan.daysRemaining} {plan.daysRemaining === 1 ? 'day' : 'days'}</span> including today.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-white/80 p-4">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Start today</p>
                      <p className="mt-1 text-lg font-semibold text-slate-950">{formatHours(plan.hoursPerDayNow)} each day</p>
                      <p className="mt-1 text-sm text-slate-600">{formatHours(plan.availableNow)} total available</p>
                      <p className={`mt-3 rounded-lg px-2.5 py-2 text-sm font-semibold ${plan.fitsNow ? 'bg-teal-100 text-teal-900' : 'bg-rose-100 text-rose-900'}`}>
                        {plan.fitsNow
                          ? `Fits your ${formatHours(plan.availableHours)} daily availability`
                          : `Exceeds your ${formatHours(plan.availableHours)} daily availability`}
                      </p>
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-amber-800">Wait one more day</p>
                      {plan.daysIfDelayed > 0 ? (
                        <>
                          <p className="mt-1 text-lg font-semibold text-slate-950">{formatHours(plan.hoursPerDayLater)} each day</p>
                          <p className="mt-1 text-sm text-slate-600">{formatHours(plan.availableLater)} total available</p>
                        </>
                      ) : (
                        <p className="mt-1 text-sm font-semibold leading-5 text-slate-900">No full day remains before the deadline.</p>
                      )}
                    </div>
                  </div>
                  {plan.totalHours > 0 && !plan.fitsNow && (
                    <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4" role="alert">
                      <p className="font-semibold text-rose-950">Required daily hours exceed your stated available daily work time.</p>
                      <p className="mt-1 text-sm leading-6 text-rose-900">This plan requires {formatHours(plan.hoursPerDayNow)} each day, but you set aside {formatHours(plan.availableHours)} per day. Consider adding daily time, extending the deadline, or reducing the scope.</p>
                    </div>
                  )}
                  {plan.totalHours > 0 && plan.fitsNow && !plan.fitsLater && (
                    <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4" role="alert">
                      <p className="font-semibold text-amber-950">Waiting one more day makes this schedule impossible with your current availability.</p>
                      <p className="mt-1 text-sm leading-6 text-amber-900">Starting today fits within {formatHours(plan.availableNow)} of planned time; waiting leaves only {formatHours(plan.availableLater)}.</p>
                    </div>
                  )}
                  {plan.totalHours > 0 && plan.fitsNow && plan.fitsLater && (
                    <p className="mt-4 text-sm leading-6 text-slate-600">This schedule fits the time you entered on paper. It is still a planning guide, not a guarantee of completion.</p>
                  )}
                  <p className="mt-4 text-sm leading-6 text-slate-600">Waiting does not say anything about your outcome. It simply removes one day of the work time you set aside.</p>
                </>
              )}
              <div className="mt-4 flex items-center justify-between gap-4 text-sm text-slate-600">
                <span>Use this as a planning prompt, not a verdict.</span>
                <button type="button" onClick={reset} className="font-semibold text-teal-800 underline decoration-2 underline-offset-4 hover:text-teal-950">
                  Start over
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
      <footer className="mx-auto mt-6 max-w-5xl text-center text-sm font-semibold text-slate-500">Powered by Codyza</footer>
    </main>
  )
}

export default App
