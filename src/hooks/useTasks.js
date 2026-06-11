import { useContext } from 'react'
import { TaskContext } from '../context/TaskContext'

export function useTasks() {
  const context = useContext(TaskContext)

  if (!context) {
    throw new Error('useTasks 必须在 TaskProvider 内使用')
  }

  return context
}
