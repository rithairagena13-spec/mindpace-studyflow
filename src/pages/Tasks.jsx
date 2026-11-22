
import { useState, useMemo } from 'react'
import { MagnifyingGlassIcon, ClipboardDocumentListIcon, PlusIcon } from '@heroicons/react/24/outline'
import AddTaskForm from '../components/AddTaskForm.jsx'
import TaskCard from '../components/TaskCard.jsx'

export default function Tasks({ tasks, addTask, toggleTask, deleteTask, updateTask }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('Newest')
  const [showForm, setShowForm] = useState(false)

  const categories = [...new Set(tasks.map((task) => task.category))]

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesSearch =
          task.title.toLowerCase().includes(search.toLowerCase()) ||
          task.description.toLowerCase().includes(search.toLowerCase())

        const matchesCategory = category === 'All' || task.category === category

        return matchesSearch && matchesCategory
      })
      .sort((a, b) => {
        if (sort === 'Newest') return b.id - a.id
        if (sort === 'Oldest') return a.id - b.id

        if (sort === 'Priority') {
          const priorityOrder = { High: 1, Medium: 2, Low: 3 }
          return priorityOrder[a.priority] - priorityOrder[b.priority]
        }

        return 0
      })
  }, [tasks, search, category, sort])

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#A995C7]">YOUR STUDY SPACE</p>
          <h1 className="mt-2 text-3xl font-bold text-[#392B46]">My Tasks</h1>
          <p className="mt-2 text-[#756781]">Organize and update your study plan.</p>
        </div>

        <div className=" mr-12 hidden h-11 w-11 items-center justify-center rounded-full bg-[#E9E0F1] font-semibold text-[#392B46] sm:flex">
          T
        </div>
      </div>

      <div className=" mr-12 rounded-2xl border border-[#E8DFEF] bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A995C7]" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by task title..."
              aria-label="Search tasks"
              className="w-full rounded-xl border border-[#E8DFEF] py-3 pl-12 pr-4 text-sm outline-none focus:border-[#A995C7]"
            />
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
            className="rounded-xl border border-[#E8DFEF] bg-white px-4 py-3 text-sm text-[#756781] outline-none focus:border-[#A995C7]"
          >
            <option value="All">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort tasks"
            className="rounded-xl border border-[#E8DFEF] bg-white px-4 py-3 text-sm text-[#756781] outline-none focus:border-[#A995C7]"
          >
            <option value="Newest">Newest first</option>
            <option value="Oldest">Oldest first</option>
            <option value="Priority">Priority</option>
          </select>

          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#392B46] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#51405F]"
          >
            <PlusIcon className="h-5 w-5" />
            {showForm ? 'Close form' : 'Add New Task'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="mt-5">
          <AddTaskForm onAddTask={addTask} />
        </div>
      )}

      <div className="mr-12 mb-4 mt-8 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#392B46]">Your Study Activities</h2>
        <span className="text-sm text-[#8B8195]">{filteredTasks.length} tasks</span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8CBE5] bg-white p-12 text-center">
          <ClipboardDocumentListIcon className="mx-auto h-12 w-12 text-[#A995C7]" />
          <h3 className="mt-4 font-semibold text-[#392B46]">No tasks found</h3>
          <p className="mt-2 text-sm text-[#8B8195]">Try changing your search or category filter.</p>
        </div>
      ) : (
          <div className="space-y-8 pr-12">        
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onUpdate={updateTask}
            />
          ))}
        </div>
      )}
    </div>
  )
}
