
import { useState, useEffect } from 'react'

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const savedValue = localStorage.getItem(key)

      return savedValue !== null
        ? JSON.parse(savedValue)
        : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.error('Unable to save data:', error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
