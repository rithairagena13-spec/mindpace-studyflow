
import initialTasks from '../data/initialTasks.js'
import useLocalStorage from './useLocalStorage.js'

export default function useTasks() {
  const [tasks, setTasks] = useLocalStorage('mindpace-tasks', initialTasks)

  function addTask(newTask) {
    const task = {
      ...newTask,
      id: Date.now(),
      completed: false,
    }

    setTasks((previousTasks) => [...previousTasks, task])
  }

  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    )
  }

  function updateTask(id, updatedTask) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, ...updatedTask }
          : task
      )
    )
  }

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
  }
}
