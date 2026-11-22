
import SectionCard from '../components/SectionCard.jsx'
import { UserCircleIcon, BellIcon, MoonIcon, ArrowPathIcon } from '@heroicons/react/24/outline'

export default function Settings({ settings, updateSetting, resetSettings }) {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8">
        <p className="text-sm font-medium text-[#A995C7]">PERSONALIZE YOUR EXPERIENCE</p>
        <h1 className={`mt-2 text-3xl font-bold ${settings.darkMode ? 'text-[#F5F0F8]' : 'text-[#392B46]'}`}>Settings</h1>
        <p className={`mt-2 ${settings.darkMode ? 'text-[#C8BBD5]' : 'text-[#756781]'}`}>Manage your preferences and make MINDPACE your own.</p>
      </div>

      <div className="space-y-6">
        <SectionCard title="Profile Preferences" description="Customize your study profile." icon={UserCircleIcon}>
          <div className="max-w-md space-y-5">
            <div>
              <label htmlFor="displayName" className={`mb-2 block text-sm font-medium ${settings.darkMode ? 'text-[#F5F0F8]' : 'text-[#392B46]'}`}>Display Name</label>
              <input id="displayName" type="text" value={settings.displayName} onChange={(event) => updateSetting('displayName', event.target.value)} className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#A995C7] ${settings.darkMode ? 'border-[#51405F] bg-[#30243B] text-white' : 'border-[#E8DFEF] bg-white text-[#392B46]'}`} />
            </div>

            <div>
              <label htmlFor="studyGoal" className={`mb-2 block text-sm font-medium ${settings.darkMode ? 'text-[#F5F0F8]' : 'text-[#392B46]'}`}>Daily Study Goal (hours)</label>
              <input id="studyGoal" type="number" min="1" max="12" value={settings.studyGoal} onChange={(event) => updateSetting('studyGoal', Number(event.target.value))} className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#A995C7] ${settings.darkMode ? 'border-[#51405F] bg-[#30243B] text-white' : 'border-[#E8DFEF] bg-white text-[#392B46]'}`} />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Notifications" description="Manage your notification preference." icon={BellIcon}>
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <span className={`text-sm ${settings.darkMode ? 'text-[#C8BBD5]' : 'text-[#756781]'}`}>Enable notifications</span>
            <input type="checkbox" checked={settings.notifications} onChange={(event) => updateSetting('notifications', event.target.checked)} className="h-5 w-5 accent-[#A995C7]" />
          </label>
        </SectionCard>

        <SectionCard title="Appearance" description="Choose your preferred appearance." icon={MoonIcon}>
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <span className={`text-sm ${settings.darkMode ? 'text-[#C8BBD5]' : 'text-[#756781]'}`}>Dark mode</span>
            <input type="checkbox" checked={settings.darkMode} onChange={(event) => updateSetting('darkMode', event.target.checked)} className="h-5 w-5 accent-[#A995C7]" />
          </label>
          <p className={`mt-3 text-xs ${settings.darkMode ? 'text-[#A995C7]' : 'text-[#8B8195]'}`}>Switch between light and dark appearance.</p>
        </SectionCard>

        <div className="flex justify-end">
          <button type="button" onClick={resetSettings} className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition ${settings.darkMode ? 'border-[#51405F] text-[#D8CBE5] hover:bg-[#30243B]' : 'border-[#E8DFEF] text-[#756781] hover:bg-[#F5F0F8]'}`}>
            <ArrowPathIcon className="h-4 w-4" />
            Reset Settings
          </button>
        </div>
      </div>
    </div>
  )
}
