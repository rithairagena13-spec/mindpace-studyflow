import { CheckCircleIcon, ClipboardDocumentListIcon, ClockIcon, PlayIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import ProgressCard from '../components/ProgressCard.jsx'
import useSettings from '../hooks/useSettings.js'

export default function Dashboard({ tasks, toggleTask }) {
  const { settings } = useSettings()

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = totalTasks - completedTasks
  const recentTasks = [...tasks].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 3)
  const firstName = settings.displayName.trim() || 'Student'
  const initial = firstName.charAt(0).toUpperCase()

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#A995C7]">YOUR STUDY SPACE</p>
          <h1 className="mt-2 text-3xl font-bold text-[#392B46]">Good morning, {firstName}</h1>
          <p className="mt-2 text-[#756781]">Here is what matters today.</p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9E0F1] font-semibold text-[#392B46]">
          {initial}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <ProgressCard title="Total Tasks" value={totalTasks} description="All your study plans" icon={ClipboardDocumentListIcon} />
        <ProgressCard title="Completed" value={completedTasks} description="Your progress so far" icon={CheckCircleIcon} />
        <ProgressCard title="Pending" value={pendingTasks} description="Tasks still to do" icon={ClockIcon} />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <section className="rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#392B46]">Upcoming Tasks</h2>
              <p className="mt-1 text-sm text-[#8B8195]">A quick look at your study activities</p>
            </div>

            <Link to="/tasks" className="text-sm font-medium text-[#8064A5] hover:underline">
              View all
            </Link>
          </div>

          {recentTasks.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-[#8B8195]">No tasks yet. Add a task to get started.</p>
              <Link to="/tasks" className="mt-3 inline-block text-sm font-semibold text-[#8064A5] hover:underline">
                Add your first task
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#F9F7FB] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      aria-label={task.completed ? `Mark ${task.title} as pending` : `Mark ${task.title} as completed`}
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${task.completed ? 'border-[#A995C7] bg-[#A995C7] text-white' : 'border-[#B9A9CA] hover:border-[#8064A5]'}`}
                    >
                      {task.completed && <CheckCircleIcon className="h-4 w-4" />}
                    </button>

                    <div className="min-w-0">
                      <h3 className={`truncate text-sm font-medium ${task.completed ? 'text-[#9B91A5] line-through' : 'text-[#392B46]'}`}>
                        {task.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#8B8195]">Due {task.dueDate}</p>
                    </div>
                  </div>

                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${task.completed ? 'bg-[#E6F3EC] text-[#347653]' : 'bg-[#F3EAFB] text-[#8064A5]'}`}>
                    {task.completed ? 'Completed' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="flex flex-col rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[#392B46]">Focus Session</h2>
          <p className="mt-1 text-sm text-[#8B8195]">Make time for focused learning.</p>

          <div className="flex flex-1 flex-col items-center justify-center py-8">
            <p className="text-5xl font-bold tracking-tight text-[#392B46]">25:00</p>
            <p className="mt-3 text-sm text-[#8B8195]">Your next focus session</p>
          </div>

          <Link to="/focus" className="flex items-center justify-center gap-2 rounded-xl bg-[#392B46] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#51405F]">
            <PlayIcon className="h-5 w-5" />
            Start Focus
          </Link>
        </section>
      </div>
    </div>
  )
}