
import { useState, useEffect } from 'react'

export default function useFocusTimer(initialMinutes = 25) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => {
        if (previousTime <= 1) {
          setIsRunning(false)
          return 0
        }

        return previousTime - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isRunning])

  function startTimer() {
    if (timeLeft > 0) {
      setIsRunning(true)
    }
  }

  function pauseTimer() {
    setIsRunning(false)
  }

  function resetTimer() {
    setIsRunning(false)
    setTimeLeft(initialMinutes * 60)
  }

  return {
    timeLeft,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
  }
}
