
import { CheckIcon, TrashIcon } from '@heroicons/react/24/outline'

export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#E8DFEF] bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${task.completed ? 'border-[#A995C7] bg-[#A995C7] text-white' : 'border-[#CFC3DB] text-transparent hover:border-[#A995C7]'}`}
          aria-label={task.completed ? 'Mark task as pending' : 'Mark task as completed'}
        >
          <CheckIcon className="h-4 w-4" />
        </button>

        <div>
          <h3 className={`font-semibold ${task.completed ? 'text-[#9B91A5] line-through' : 'text-[#392B46]'}`}>
            {task.title}
          </h3>

          <p className="mt-1 text-sm text-[#8B8195]">{task.description}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#F5F0F8] px-3 py-1 text-xs font-medium text-[#756781]">
              {task.category}
            </span>

            <span className={`rounded-full px-3 py-1 text-xs font-medium ${task.priority === 'High' ? 'bg-[#FCE8E8] text-[#B84C4C]' : task.priority === 'Medium' ? 'bg-[#FFF2DA] text-[#A87527]' : 'bg-[#E6F3EC] text-[#347653]'}`}>
              {task.priority}
            </span>

            <span className="text-xs text-[#8B8195]">Due {task.dueDate}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="flex items-center justify-center gap-2 self-end rounded-lg px-3 py-2 text-sm text-[#B84C4C] transition hover:bg-[#FCE8E8] sm:self-center"
        aria-label={`Delete ${task.title}`}
      >
        <TrashIcon className="h-4 w-4" />
        Delete
      </button>
    </div>
  )
}
