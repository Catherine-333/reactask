import { Link, Route, Routes, useParams } from 'react-router-dom'

const tasks = [
  { number: 1, title: 'Task 01', description: 'Open your first task workspace.' },
  { number: 2, title: 'Task 02', description: 'Continue to your second task.' },
  { number: 3, title: 'Task 03', description: 'Jump into your third task.' },
  { number: 5, title: 'Task 05', description: 'Go directly to Task 5.' },
]

function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
      <header className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3" aria-label="Taskspace home">
          <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-lg font-bold text-white shadow-lg shadow-indigo-200">
            T
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">Taskspace</span>
        </Link>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-500">
          YOUR WORKSPACE
        </span>
      </header>

      <section className="relative mt-10 overflow-hidden rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-xl shadow-slate-200 sm:mt-14 sm:px-12 sm:py-14">
        <div className="absolute -right-16 -top-28 size-80 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="absolute -bottom-36 right-1/3 size-72 rounded-full bg-sky-400/15 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-200">
            <span className="size-1.5 rounded-full bg-indigo-300" />
            All your work, in one place
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Pick up where
            <br className="hidden sm:block" /> you left off.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-slate-300">
            Choose a task below to open its page. Your task spaces are ready whenever you are.
          </p>
        </div>
      </section>

      <section className="mt-10 sm:mt-14" aria-labelledby="tasks-heading">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-indigo-600">YOUR PROJECTS</p>
            <h2 id="tasks-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Task links
            </h2>
          </div>
          <span className="text-sm text-slate-500">{tasks.length} tasks</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tasks.map((task) => (
            <Link
              key={task.number}
              to={`/task/${task.number}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700 transition group-hover:bg-indigo-600 group-hover:text-white">
                  {String(task.number).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600">
                  →
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{task.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">{task.description}</p>
              <span className="mt-5 inline-flex text-sm font-semibold text-indigo-700">
                Open task <span className="ml-1" aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="mt-14 border-t border-slate-200 pt-5 text-sm text-slate-400">
        Select a task card to navigate to its page.
      </footer>
    </main>
  )
}

function TaskPage() {
  const { taskNumber } = useParams()
  const task = tasks.find((item) => String(item.number) === taskNumber)

  if (!task) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Page not found</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">That task doesn’t exist.</h1>
        <Link to="/" className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
          Back to tasks
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-5 py-8 sm:px-8">
      <Link to="/" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-700">
        <span aria-hidden="true">←</span> All tasks
      </Link>
      <section className="my-auto py-16">
        <span className="inline-grid size-14 place-items-center rounded-2xl bg-indigo-50 font-bold text-indigo-700">
          {String(task.number).padStart(2, '0')}
        </span>
        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-indigo-600">Task workspace</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{task.title}</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-slate-500">
          This page is set up for Task {task.number}. Add the task-specific content here.
        </p>
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
          Task content goes here.
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/task/:taskNumber" element={<TaskPage />} />
      <Route path="*" element={<TaskPage />} />
    </Routes>
  )
}

export default App
