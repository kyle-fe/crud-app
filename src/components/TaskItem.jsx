import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { useState } from 'react'
import { useTasks } from '../hooks/useTasks'

export function TaskItem({ task }) {
  const { updateTask, deleteTask } = useTasks()
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [editError, setEditError] = useState('')

  const handleToggle = () => {
    updateTask(task.id, { completed: !task.completed })
  }

  const cancelEditing = () => {
    setTitle(task.title)
    setEditError('')
    setIsEditing(false)
  }

  const saveTitle = async () => {
    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setEditError('请输入任务标题。')
      return
    }

    if (trimmedTitle.length > 100) {
      setEditError('任务标题不能超过 100 个字符。')
      return
    }

    try {
      await updateTask(task.id, { title: trimmedTitle })
      setIsEditing(false)
      setEditError('')
    } catch {
      setEditError('更新任务失败，请稍后重试。')
    }
  }

  const handleEditKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      saveTitle()
    }

    if (event.key === 'Escape') {
      cancelEditing()
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`确认删除任务“${task.title}”吗？`)) {
      return
    }

    try {
      await deleteTask(task.id)
    } catch {
      setEditError('删除任务失败，请稍后重试。')
    }
  }

  return (
    <li className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <input
        aria-label={task.completed ? '已完成' : '未完成'}
        checked={task.completed}
        className="task-checkbox"
        onChange={handleToggle}
        type="checkbox"
      />
      <div className="task-content">
        {isEditing ? (
          <>
            <input
              aria-label="编辑任务标题"
              className="edit-title-input"
              maxLength={101}
              onChange={(event) => {
                setTitle(event.target.value)
                if (editError) setEditError('')
              }}
              onKeyDown={handleEditKeyDown}
              value={title}
            />
            {editError && <p className="field-error">{editError}</p>}
          </>
        ) : (
          <h2>{task.title}</h2>
        )}
        <p>创建于 {format(new Date(task.createdAt), 'yyyy年M月d日', { locale: zhCN })}</p>
      </div>
      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="text-button" onClick={saveTitle} type="button">
              保存
            </button>
            <button className="text-button muted-button" onClick={cancelEditing} type="button">
              取消
            </button>
          </>
        ) : (
          <>
            <span className="task-label">
              {task.completed ? '已完成' : '进行中'}
            </span>
            <button
              className="text-button"
              onClick={() => setIsEditing(true)}
              type="button"
            >
              编辑
            </button>
            <button
              className="text-button delete-button"
              onClick={handleDelete}
              type="button"
            >
              删除
            </button>
          </>
        )}
      </div>
    </li>
  )
}
