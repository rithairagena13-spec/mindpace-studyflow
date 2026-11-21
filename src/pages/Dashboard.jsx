
import { CheckCircleIcon, ClipboardDocumentListIcon, ClockIcon } from '@heroicons/react/24/outline'
import ProgressCard from '../components/ProgressCard.jsx'

export default function Dashboard({ tasks }) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = totalTasks - completedTasks
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)

  const recentTasks = [...tasks].sort((a, b) => b.id - a.id).slice(0, 4)

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="text-sm font-medium text-[#A995C7]">YOUR STUDY OVERVIEW</p>
        <h1 className="mt-2 text-3xl font-bold text-[#392B46]">Welcome to MINDPACE</h1>
        <p className="mt-2 text-[#756781]">Stay organized, keep learning, and make progress every day.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <ProgressCard title="Total Tasks" value={totalTasks} description="All your study tasks" icon={ClipboardDocumentListIcon} />
        <ProgressCard title="Completed Tasks" value={completedTasks} description="Tasks you have finished" icon={CheckCircleIcon} />
        <ProgressCard title="Pending Tasks" value={pendingTasks} description="Tasks still waiting for you" icon={ClockIcon} />
      </div>

      <div className="mt-8 rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#392B46]">Study Progress</h2>
            <p className="mt-1 text-sm text-[#8B8195]">Your completed tasks so far</p>
          </div>
          <span className="text-2xl font-bold text-[#A995C7]">{progress}%</span>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#F0EAF5]">
          <div className="h-full rounded-full bg-[#A995C7] transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        <p className="mt-3 text-sm text-[#756781]">{completedTasks} of {totalTasks} tasks completed</p>
      </div>

      <div className="mt-8 rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#392B46]">Recent Tasks</h2>
        <p className="mt-1 text-sm text-[#8B8195]">A quick look at your latest study activities</p>

        {recentTasks.length === 0 ? (
          <p className="mt-6 text-sm text-[#8B8195]">No tasks yet. Your study activities will appear here.</p>
        ) : (
          <div className="mt-5 space-y-3">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between gap-4 rounded-xl bg-[#F9F7FB] p-4">
                <div>
                  <h3 className="font-medium text-[#392B46]">{task.title}</h3>
                  <p className="mt-1 text-xs text-[#8B8195]">{task.category} · Due {task.dueDate}</p>
                </div>

                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${task.completed ? 'bg-[#E6F3EC] text-[#347653]' : 'bg-[#F3EAFB] text-[#8064A5]'}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
