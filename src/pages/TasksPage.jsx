import { useEffect, useMemo, useState } from 'react'
import { SearchBar } from '../components/SearchBar'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'

export function TasksPage() {
  const { tasks, isLoading, error, loadTasks, clearCompleted } = useTasks()
  const [searchQuery, setSearchQuery] = useState('')
  const completedCount = tasks.filter((task) => task.completed).length

  const filteredTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase()

    if (!normalizedQuery) {
      return tasks
    }

    return tasks.filter((task) =>
      task.title.toLocaleLowerCase().includes(normalizedQuery),
    )
  }, [searchQuery, tasks])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  return (
    <main className="tasks-page">
      <header className="tasks-header">
        <p className="eyebrow">任务管理</p>
        <h1>我的任务</h1>
        <p>集中查看任务状态和创建日期。</p>
      </header>

      <TaskForm />
      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      <div className="task-toolbar">
        <span>{completedCount} 条已完成任务</span>
        <button
          disabled={completedCount === 0}
          onClick={clearCompleted}
          type="button"
        >
          Clear completed
        </button>
      </div>

      <section className="tasks-panel" aria-live="polite">
        {isLoading && <p className="status-message">Loading...</p>}
        {!isLoading && error && (
          <p className="status-message error-message" role="alert">
            {error}
          </p>
        )}
        {!isLoading && !error && (
          <TaskList
            hasSearchQuery={Boolean(searchQuery.trim())}
            tasks={filteredTasks}
          />
        )}
      </section>
    </main>
  )
}
