/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { taskService } from '../services/taskService'

export const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const loadTasks = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const loadedTasks = await taskService.getTasks()
      setTasks(loadedTasks)
    } catch {
      setError('任务加载失败，请稍后重试。')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const addTask = useCallback(async (title) => {
    const newTask = await taskService.createTask(title)
    setTasks((currentTasks) => [newTask, ...currentTasks])
    toast.success('任务创建成功')
    return newTask
  }, [])

  const updateTask = useCallback(async (id, updates) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task,
      ),
    )

    try {
      const updatedTask = await taskService.updateTask(id, updates)
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === id ? updatedTask : task)),
      )
      toast.success('任务更新成功')
      return updatedTask
    } catch (updateError) {
      await loadTasks()
      throw updateError
    }
  }, [loadTasks])

  const deleteTask = useCallback(async (id) => {
    await taskService.deleteTask(id)
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
    toast.success('任务删除成功')
  }, [])

  const clearCompleted = useCallback(async () => {
    const clearedCount = await taskService.clearCompletedTasks()
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed))
    toast.success(`已清除 ${clearedCount} 条已完成任务`)
  }, [])

  const value = useMemo(
    () => ({
      tasks,
      isLoading,
      error,
      loadTasks,
      addTask,
      updateTask,
      deleteTask,
      clearCompleted,
    }),
    [
      tasks,
      isLoading,
      error,
      loadTasks,
      addTask,
      updateTask,
      deleteTask,
      clearCompleted,
    ],
  )

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
