
import useLocalStorage from './useLocalStorage.js'

export default function useSettings() {
  const [settings, setSettings] = useLocalStorage('mindpace-settings', {
    displayName: 'Student',
    studyGoal: 4,
    notifications: true,
    darkMode: false,
  })

  function updateSetting(name, value) {
    setSettings((previousSettings) => ({
      ...previousSettings,
      [name]: value,
    }))
  }

  function resetSettings() {
    setSettings({
      displayName: 'Student',
      studyGoal: 4,
      notifications: true,
      darkMode: false,
    })
  }

  return {
    settings,
    updateSetting,
    resetSettings,
  }
}
