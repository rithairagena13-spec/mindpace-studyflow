
import { useState } from 'react'
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

export default function TaskCard({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [error, setError] = useState('')
  const [editedTask, setEditedTask] = useState({
    title: task.title,
    description: task.description,
    category: task.category,
    priority: task.priority,
    dueDate: task.dueDate,
  })

  function handleChange(event) {
    const { name, value } = event.target
    setEditedTask((previousTask) => ({
      ...previousTask,
      [name]: value,
    }))
  }

  function handleSave(event) {
    event.preventDefault()

    if (!editedTask.title.trim() || !editedTask.description.trim() || !editedTask.dueDate) {
      setError('Please complete all fields before saving.')
      return
    }

    onUpdate(task.id, {
      ...editedTask,
      title: editedTask.title.trim(),
      description: editedTask.description.trim(),
    })

    toast.success('Task updated successfully!')
    setError('')
    setIsEditing(false)
  }

  function handleCancel() {
    setEditedTask({
      title: task.title,
      description: task.description,
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate,
    })
    setError('')
    setIsEditing(false)
  }

  function handleToggle() {
    onToggle(task.id)
    toast.success(task.completed ? 'Task marked as pending.' : 'Task completed!')
  }

  function handleDelete() {
    onDelete(task.id)
    toast.success('Task deleted successfully!')
  }

  if (isEditing) {
    return (
      <form onSubmit={handleSave} className="rounded-2xl border border-[#D8CBE5] bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-semibold text-[#392B46]">Edit Task</h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input name="title" value={editedTask.title} onChange={handleChange} placeholder="Task title" aria-label="Task title" className="rounded-xl border border-[#E8DFEF] px-4 py-3 text-sm outline-none focus:border-[#A995C7]" />
          <input name="description" value={editedTask.description} onChange={handleChange} placeholder="Description" aria-label="Task description" className="rounded-xl border border-[#E8DFEF] px-4 py-3 text-sm outline-none focus:border-[#A995C7]" />

          <select name="category" value={editedTask.category} onChange={handleChange} aria-label="Task category" className="rounded-xl border border-[#E8DFEF] bg-white px-4 py-3 text-sm">
            <option>Programming</option>
            <option>Database</option>
            <option>Design</option>
            <option>Networking</option>
            <option>Web Development</option>
            <option>Software Engineering</option>
            <option>Study</option>
            <option>Other</option>
          </select>

          <select name="priority" value={editedTask.priority} onChange={handleChange} aria-label="Task priority" className="rounded-xl border border-[#E8DFEF] bg-white px-4 py-3 text-sm">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input type="date" name="dueDate" value={editedTask.dueDate} onChange={handleChange} aria-label="Task due date" className="rounded-xl border border-[#E8DFEF] px-4 py-3 text-sm" />
        </div>

        {error && <p role="alert" className="mt-4 text-sm text-[#B84C4C]">{error}</p>}

        <div className="mt-5 flex justify-end gap-3">
          <button type="button" onClick={handleCancel} className="flex items-center gap-2 rounded-xl border border-[#E8DFEF] px-4 py-2 text-sm text-[#756781] hover:bg-[#F5F0F8]">
            <XMarkIcon className="h-4 w-4" />
            Cancel
          </button>

          <button type="submit" className="rounded-xl bg-[#392B46] px-5 py-2 text-sm font-medium text-white hover:bg-[#51405F]">
            Save Changes
          </button>
        </div>
      </form>
    )
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#E8DFEF] bg-white p-10 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        <button
          type="button"
          onClick={handleToggle}
          aria-label={task.completed ? 'Mark task as pending' : 'Mark task as completed'}
          className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${task.completed ? 'border-[#A995C7] bg-[#A995C7] text-white' : 'border-[#B9A9CA] text-transparent hover:border-[#8064A5]'}`}
        >
          {task.completed && <CheckIcon className="h-3 w-3" />}
        </button>

        <div className="min-w-0">
          <h3 className={`font-semibold ${task.completed ? 'text-[#9B91A5] line-through' : 'text-[#392B46]'}`}>
            {task.title}
          </h3>

          <p className="mt-1 text-xs text-[#8B8195]">
            {task.dueDate} <span className="mx-1">•</span> {task.priority} priority
          </p>
        </div>
      </div>

    <div className="flex w-28 shrink-0 flex-col items-start gap-2 sm:mr-20">
        <span className="rounded-full bg-[#E9F4F1] px-3 py-1 text-xs font-semibold text-[#438778]">
          {task.category}
        </span>

        <div className="flex items-center gap-3">
          <button onClick={() => setIsEditing(true)} className="text-xs text-[#8B8195] transition hover:text-[#392B46]" aria-label={`Edit ${task.title}`}>
            Edit
          </button>

          <button onClick={handleDelete} className="text-xs text-[#8B8195] transition hover:text-[#B84C4C]" aria-label={`Delete ${task.title}`}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
