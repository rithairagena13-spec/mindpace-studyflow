
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { HomeIcon, ClipboardDocumentListIcon, ClockIcon, Cog6ToothIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', path: '/', icon: HomeIcon },
  { name: 'Tasks', path: '/tasks', icon: ClipboardDocumentListIcon },
  { name: 'Focus', path: '/focus', icon: ClockIcon },
  { name: 'Settings', path: '/settings', icon: Cog6ToothIcon },
]

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <header className="fixed left-0 top-0 z-40 flex w-full items-center justify-between border-b border-[#E8DFEF] bg-white px-5 py-4 lg:hidden">
        <h1 className="text-xl font-bold text-[#392B46]">MINDPACE</h1>
        <button onClick={() => setIsOpen(!isOpen)} className="rounded-lg p-2 text-[#392B46] hover:bg-[#F5F0F8]" aria-label={isOpen ? 'Close navigation' : 'Open navigation'}>
          {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </header>

      {isOpen && (
        <button onClick={() => setIsOpen(false)} className="fixed inset-0 z-40 bg-black/30 lg:hidden" aria-label="Close navigation overlay" />
      )}

      <aside className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-[#E8DFEF] bg-white px-6 py-8 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="mb-12">
          <h1 className="text-2xl font-bold tracking-tight text-[#392B46]">MINDPACE</h1>
          <p className="mt-1 text-sm text-[#A995C7]">Your Space. Your Focus. Your Progress.</p>
        </div>

        <nav className="flex flex-col gap-3">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink key={item.name} to={item.path} end={item.path === '/'} onClick={() => setIsOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-[#392B46] text-white shadow-md' : 'text-[#756781] hover:bg-[#F5F0F8] hover:text-[#392B46]'}`}>
                <Icon className="h-5 w-5" />
                {item.name}
              </NavLink>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
