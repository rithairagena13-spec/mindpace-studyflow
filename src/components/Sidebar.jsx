
import {
  HomeIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline'
import { NavLink } from 'react-router-dom'

const navigation = [
  { name: 'Dashboard', path: '/', icon: HomeIcon },
  { name: 'Tasks', path: '/tasks', icon: ClipboardDocumentListIcon },
  { name: 'Focus', path: '/focus', icon: ClockIcon },
  { name: 'Settings', path: '/settings', icon: Cog6ToothIcon },
]

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r border-[#E8DFEF] bg-white px-6 py-8">
      <div className="mb-12">
        <h1 className="text-2xl font-bold tracking-tight text-[#392B46]">
          MINDPACE
        </h1>
        <p className="mt-1 text-sm text-[#A995C7]">
          Your Space. Your Focus. Your Progress.
        </p>
      </div>

      <nav className="flex flex-col gap-3">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#392B46] text-white shadow-md'
                    : 'text-[#756781] hover:bg-[#F5F0F8] hover:text-[#392B46]'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
