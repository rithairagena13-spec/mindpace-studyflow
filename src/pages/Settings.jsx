
import useSettings from '../hooks/useSettings.js'
import { UserCircleIcon, BellIcon, MoonIcon, ArrowPathIcon } from '@heroicons/react/24/outline'

export default function Settings() {
  const { settings, updateSetting, resetSettings } = useSettings()

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <p className="text-sm font-medium text-[#A995C7]">PERSONALIZE YOUR EXPERIENCE</p>
        <h1 className="mt-2 text-3xl font-bold text-[#392B46]">Settings</h1>
        <p className="mt-2 text-[#756781]">Manage your preferences and make MINDPACE your own.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <UserCircleIcon className="h-6 w-6 text-[#A995C7]" />
            <div>
              <h2 className="font-semibold text-[#392B46]">Profile Preferences</h2>
              <p className="mt-1 text-sm text-[#8B8195]">Customize your study profile.</p>
            </div>
          </div>

          <label htmlFor="displayName" className="mb-2 block text-sm font-medium text-[#392B46]">Display Name</label>
          <input
            id="displayName"
            type="text"
            value={settings.displayName}
            onChange={(event) => updateSetting('displayName', event.target.value)}
            className="w-full max-w-md rounded-xl border border-[#E8DFEF] px-4 py-3 text-sm outline-none focus:border-[#A995C7]"
          />

          <label htmlFor="studyGoal" className="mb-2 mt-5 block text-sm font-medium text-[#392B46]">Daily Study Goal (hours)</label>
          <input
            id="studyGoal"
            type="number"
            min="1"
            max="12"
            value={settings.studyGoal}
            onChange={(event) => updateSetting('studyGoal', Number(event.target.value))}
            className="w-full max-w-md rounded-xl border border-[#E8DFEF] px-4 py-3 text-sm outline-none focus:border-[#A995C7]"
          />
        </section>

        <section className="rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <BellIcon className="h-6 w-6 text-[#A995C7]" />
            <div>
              <h2 className="font-semibold text-[#392B46]">Notifications</h2>
              <p className="mt-1 text-sm text-[#8B8195]">Manage your notification preference.</p>
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <span className="text-sm text-[#756781]">Enable notifications</span>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(event) => updateSetting('notifications', event.target.checked)}
              className="h-5 w-5 accent-[#A995C7]"
            />
          </label>
        </section>

        <section className="rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <MoonIcon className="h-6 w-6 text-[#A995C7]" />
            <div>
              <h2 className="font-semibold text-[#392B46]">Appearance</h2>
              <p className="mt-1 text-sm text-[#8B8195]">Choose your preferred appearance.</p>
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <span className="text-sm text-[#756781]">Dark mode preference</span>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(event) => updateSetting('darkMode', event.target.checked)}
              className="h-5 w-5 accent-[#A995C7]"
            />
          </label>
          <p className="mt-3 text-xs text-[#8B8195]">This saves your preference. Dark theme styling will be applied in a later design step.</p>
        </section>

        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={resetSettings}
            className="flex items-center gap-2 rounded-xl border border-[#E8DFEF] px-5 py-3 text-sm font-medium text-[#756781] transition hover:bg-[#F5F0F8]"
          >
            <ArrowPathIcon className="h-4 w-4" />
            Reset Settings
          </button>

          <button
            type="submit"
            className="rounded-xl bg-[#392B46] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#51405F]"
          >
            Save Preferences
          </button>
        </div>
      </form>
    </div>
  )
}
