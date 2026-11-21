
import { useState, useRef } from 'react'
import { PlusIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

export default function AddTaskForm({ onAddTask }) {
  const titleRef = useRef(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Programming',
    priority: 'Medium',
    dueDate: '',
  })
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!formData.title.trim() || !formData.description.trim() || !formData.dueDate) {
      setError('Please complete all fields before adding your task.')
      titleRef.current.focus()
      return
    }

    onAddTask({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
    })

    toast.success('Task added successfully!')

    setFormData({
      title: '',
      description: '',
      category: 'Programming',
      priority: 'Medium',
      dueDate: '',
    })

    setError('')
    titleRef.current.focus()
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-[#392B46]">Create a New Task</h2>
        <p className="mt-1 text-sm text-[#8B8195]">Add something you want to accomplish.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-medium text-[#392B46]">Task Title</label>
          <input ref={titleRef} id="title" name="title" value={formData.title} onChange={handleChange} placeholder="Enter task title" className="w-full rounded-xl border border-[#E8DFEF] px-4 py-3 text-sm outline-none focus:border-[#A995C7] focus:ring-2 focus:ring-[#A995C7]/20" />
        </div>

        <div>
          <label htmlFor="description" className="mb-2 block text-sm font-medium text-[#392B46]">Description</label>
          <input id="description" name="description" value={formData.description} onChange={handleChange} placeholder="Describe your task" className="w-full rounded-xl border border-[#E8DFEF] px-4 py-3 text-sm outline-none focus:border-[#A995C7] focus:ring-2 focus:ring-[#A995C7]/20" />
        </div>

        <div>
          <label htmlFor="category" className="mb-2 block text-sm font-medium text-[#392B46]">Category</label>
          <select id="category" name="category" value={formData.category} onChange={handleChange} className="w-full rounded-xl border border-[#E8DFEF] bg-white px-4 py-3 text-sm outline-none focus:border-[#A995C7]">
            <option>Programming</option>
            <option>Database</option>
            <option>Design</option>
            <option>Networking</option>
            <option>Web Development</option>
            <option>Software Engineering</option>
            <option>Study</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="priority" className="mb-2 block text-sm font-medium text-[#392B46]">Priority</label>
          <select id="priority" name="priority" value={formData.priority} onChange={handleChange} className="w-full rounded-xl border border-[#E8DFEF] bg-white px-4 py-3 text-sm outline-none focus:border-[#A995C7]">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div>
          <label htmlFor="dueDate" className="mb-2 block text-sm font-medium text-[#392B46]">Due Date</label>
          <input id="dueDate" name="dueDate" type="date" value={formData.dueDate} onChange={handleChange} className="w-full rounded-xl border border-[#E8DFEF] px-4 py-3 text-sm outline-none focus:border-[#A995C7] focus:ring-2 focus:ring-[#A995C7]/20" />
        </div>
      </div>

      {error && <p role="alert" className="mt-4 text-sm text-[#B84C4C]">{error}</p>}

      <button type="submit" className="mt-5 flex items-center gap-2 rounded-xl bg-[#392B46] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#51405F]">
        <PlusIcon className="h-5 w-5" />
        Add Task
      </button>
    </form>
  )
}
