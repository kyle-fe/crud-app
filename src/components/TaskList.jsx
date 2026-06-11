import { TaskItem } from './TaskItem'

export function TaskList({ tasks, hasSearchQuery }) {
  if (tasks.length === 0) {
    return (
      <p className="status-message">
        {hasSearchQuery
          ? 'No tasks match your search.'
          : 'No tasks yet. Add one above.'}
      </p>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
