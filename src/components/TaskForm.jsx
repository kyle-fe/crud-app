import { useState } from 'react'
import { useTasks } from '../hooks/useTasks'

function validateTitle(title) {
  const trimmedTitle = title.trim()

  if (!trimmedTitle) {
    return '请输入任务标题。'
  }

  if (trimmedTitle.length > 100) {
    return '任务标题不能超过 100 个字符。'
  }

  return ''
}

export function TaskForm() {
  const { addTask } = useTasks()
  const [title, setTitle] = useState('')
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationError = validateTitle(title)

    if (validationError) {
      setFormError(validationError)
      return
    }

    setIsSubmitting(true)
    setFormError('')

    try {
      await addTask(title)
      setTitle('')
    } catch {
      setFormError('创建任务失败，请稍后重试。')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="task-form-row">
        <input
          aria-describedby={formError ? 'task-title-error' : undefined}
          aria-invalid={Boolean(formError)}
          maxLength={101}
          onChange={(event) => {
            setTitle(event.target.value)
            if (formError) setFormError('')
          }}
          placeholder="输入新任务标题"
          type="text"
          value={title}
        />
        <button disabled={isSubmitting} type="submit">
          {isSubmitting ? '添加中...' : '添加任务'}
        </button>
      </div>
      {formError && (
        <p className="field-error" id="task-title-error" role="alert">
          {formError}
        </p>
      )}
    </form>
  )
}
