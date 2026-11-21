
import { useState, useMemo } from 'react'
import { MagnifyingGlassIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline'
import AddTaskForm from '../components/AddTaskForm.jsx'
import TaskCard from '../components/TaskCard.jsx'

export default function Tasks({ tasks, addTask, toggleTask, deleteTask, updateTask }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('Newest')

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) || task.description.toLowerCase().includes(search.toLowerCase())
        const matchesFilter = filter === 'All' || (filter === 'Completed' && task.completed) || (filter === 'Pending' && !task.completed)

        return matchesSearch && matchesFilter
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
  }, [tasks, search, filter, sort])

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="text-sm font-medium text-[#A995C7]">STAY ORGANIZED</p>
        <h1 className="mt-2 text-3xl font-bold text-[#392B46]">My Tasks</h1>
        <p className="mt-2 text-[#756781]">Manage your study activities and keep moving forward.</p>
      </div>

      <AddTaskForm onAddTask={addTask} />

      <div className="mt-8 rounded-2xl border border-[#E8DFEF] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A995C7]" />
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your tasks..." className="w-full rounded-xl border border-[#E8DFEF] py-3 pl-12 pr-4 text-sm outline-none focus:border-[#A995C7]" />
          </div>

          <div className="flex flex-wrap gap-3">
            <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-xl border border-[#E8DFEF] bg-white px-4 py-3 text-sm text-[#392B46] outline-none focus:border-[#A995C7]">
              <option>All</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>

            <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-xl border border-[#E8DFEF] bg-white px-4 py-3 text-sm text-[#392B46] outline-none focus:border-[#A995C7]">
              <option>Newest</option>
              <option>Oldest</option>
              <option>Priority</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-4 mt-8 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#392B46]">Your Study Activities</h2>
        <span className="text-sm text-[#8B8195]">{filteredTasks.length} tasks</span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8CBE5] bg-white p-12 text-center">
          <ClipboardDocumentListIcon className="mx-auto h-12 w-12 text-[#A995C7]" />
          <h3 className="mt-4 font-semibold text-[#392B46]">No tasks found</h3>
          <p className="mt-2 text-sm text-[#8B8195]">Try changing your search or filter.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} onUpdate={updateTask} />
          ))}
        </div>
      )}
    </div>
  )
}
