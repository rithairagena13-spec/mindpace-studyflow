
import { PlayIcon, PauseIcon, ArrowPathIcon, ClockIcon } from '@heroicons/react/24/outline'
import useFocusTimer from '../hooks/useFocusTimer.js'

export default function Focus() {
  const { timeLeft, isRunning, startTimer, pauseTimer, resetTimer } = useFocusTimer(25)

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-10">
        <p className="text-sm font-medium text-[#A995C7]">TIME TO CONCENTRATE</p>
        <h1 className="mt-2 text-3xl font-bold text-[#392B46]">Focus Space</h1>
        <p className="mt-2 text-[#756781]">Give your attention to one task at a time.</p>
      </div>

      <div className="rounded-3xl border border-[#E8DFEF] bg-white px-6 py-12 text-center shadow-sm sm:px-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5F0F8] text-[#A995C7]">
          <ClockIcon className="h-8 w-8" />
        </div>

        <h2 className="mt-6 text-xl font-semibold text-[#392B46]">Focus Session</h2>
        <p className="mt-2 text-sm text-[#8B8195]">A 25-minute session dedicated to your progress.</p>

        <div className="my-10">
          <p className="text-7xl font-bold tracking-tight text-[#392B46] sm:text-8xl">{formattedTime}</p>
          <p className="mt-4 text-sm font-medium text-[#A995C7]">{timeLeft === 0 ? 'SESSION COMPLETED' : isRunning ? 'STAY FOCUSED' : 'READY WHEN YOU ARE'}</p>
        </div>

        <div className="mx-auto h-2 max-w-md overflow-hidden rounded-full bg-[#F0EAF5]">
          <div className="h-full rounded-full bg-[#A995C7] transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {!isRunning ? (
            <button onClick={startTimer} disabled={timeLeft === 0} className="flex items-center gap-2 rounded-xl bg-[#392B46] px-7 py-3 font-medium text-white transition hover:bg-[#51405F] disabled:cursor-not-allowed disabled:opacity-50">
              <PlayIcon className="h-5 w-5" />
              Start
            </button>
          ) : (
            <button onClick={pauseTimer} className="flex items-center gap-2 rounded-xl bg-[#392B46] px-7 py-3 font-medium text-white transition hover:bg-[#51405F]">
              <PauseIcon className="h-5 w-5" />
              Pause
            </button>
          )}

          <button onClick={resetTimer} className="flex items-center gap-2 rounded-xl border border-[#E8DFEF] px-7 py-3 font-medium text-[#756781] transition hover:bg-[#F5F0F8]">
            <ArrowPathIcon className="h-5 w-5" />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-[#392B46] p-6 text-white">
        <h3 className="font-semibold">A little reminder</h3>
        <p className="mt-2 text-sm leading-6 text-[#E4DDED]">Focus on one thing at a time. Small, consistent efforts make meaningful progress.</p>
      </div>
    </div>
  )
}
