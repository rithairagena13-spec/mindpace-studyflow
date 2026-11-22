
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/Dashboard.jsx'
import Tasks from './pages/Tasks.jsx'
import Focus from './pages/Focus.jsx'
import Settings from './pages/Settings.jsx'
import Sidebar from './components/Sidebar.jsx'
import useTasks from './hooks/useTasks.js'
import useSettings from './hooks/useSettings.js'

export default function App() {
  const taskData = useTasks()
  const { settings, updateSetting, resetSettings } = useSettings()

  return (
    <BrowserRouter>
      <div className={`min-h-screen ${settings.darkMode ? 'dark bg-[#21182B] text-[#F5F0F8]' : 'bg-[#F5F0F8]'}`}>
        <Toaster position="top-right" />
        <Sidebar />

        <main className="ml-0 min-h-screen px-4 pb-8 pt-24 sm:px-6 lg:ml-64 lg:px-8 lg:pt-8">
          <Routes>
            <Route path="/" element={<Dashboard {...taskData} />} />
            <Route path="/tasks" element={<Tasks {...taskData} />} />
            <Route path="/focus" element={<Focus />} />
            <Route
              path="/settings"
              element={
                <Settings
                  settings={settings}
                  updateSetting={updateSetting}
                  resetSettings={resetSettings}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
