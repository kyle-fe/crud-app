import { mockTasks } from '../data/mockTasks.js'

const NETWORK_DELAY = 400
const STORAGE_KEY = 'crud-app-tasks'

function cloneTasks(sourceTasks) {
  return sourceTasks.map((task) => ({ ...task }))
}

function loadStoredTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY)

    if (storedTasks) {
      const parsedTasks = JSON.parse(storedTasks)

      if (Array.isArray(parsedTasks)) {
        return cloneTasks(parsedTasks)
      }
    }
  } catch {
    // Fall back to mock tasks when stored data is unavailable or invalid.
  }

  return cloneTasks(mockTasks)
}

function persistTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

let tasks = loadStoredTasks()

function waitForResult(result) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(result), NETWORK_DELAY)
  })
}

export function getTasks() {
  return waitForResult(cloneTasks(tasks))
}

export function createTask(title) {
  const newTask = {
    id: Date.now(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  }

  tasks = [newTask, ...tasks]
  persistTasks()
  return waitForResult({ ...newTask })
}

export function updateTask(id, updates) {
  const taskIndex = tasks.findIndex((task) => task.id === id)

  if (taskIndex === -1) {
    return Promise.reject(new Error('任务不存在'))
  }

  const updatedTask = { ...tasks[taskIndex], ...updates }
  tasks = tasks.map((task) => (task.id === id ? updatedTask : task))
  persistTasks()

  return waitForResult({ ...updatedTask })
}

export function deleteTask(id) {
  const taskExists = tasks.some((task) => task.id === id)

  if (!taskExists) {
    return Promise.reject(new Error('任务不存在'))
  }

  tasks = tasks.filter((task) => task.id !== id)
  persistTasks()
  return waitForResult(id)
}

export function clearCompletedTasks() {
  const completedCount = tasks.filter((task) => task.completed).length
  tasks = tasks.filter((task) => !task.completed)
  persistTasks()

  return waitForResult(completedCount)
}

export const taskService = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  clearCompletedTasks,
}
