import type { TaskItem } from '../types'

interface TaskCardProps {
  task: TaskItem
  busy: boolean
  onEdit: (task: TaskItem) => void
  onToggle: (task: TaskItem) => void
  onDelete: (task: TaskItem) => void
}

const dateFormatter = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function TaskCard({
  task,
  busy,
  onEdit,
  onToggle,
  onDelete,
}: TaskCardProps) {
  const dueDate = task.dueDate
    ? `Vence: ${dateFormatter.format(new Date(`${task.dueDate}T00:00:00`))}`
    : 'Sin fecha de vencimiento'

  return (
    <li className={`task-card${task.isCompleted ? ' completed' : ''}`}>
      <div className="task-card-top">
        <div className="task-info">
          <h3 className="task-title">{task.title}</h3>
          <p className="task-description">
            {task.description ?? 'Sin descripción'}
          </p>
          <span className="task-due">{dueDate}</span>
        </div>
        <span
          className={`status-badge ${task.isCompleted ? 'completed' : 'pending'}`}
        >
          {task.isCompleted ? 'Completada' : 'Pendiente'}
        </span>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="btn-action"
          onClick={() => onToggle(task)}
          disabled={busy}
        >
          {task.isCompleted ? 'Reabrir' : 'Completar'}
        </button>
        <button
          type="button"
          className="btn-action"
          onClick={() => onEdit(task)}
          disabled={busy}
        >
          Editar
        </button>
        <button
          type="button"
          className="btn-action danger"
          onClick={() => onDelete(task)}
          disabled={busy}
        >
          Eliminar
        </button>
      </div>
    </li>
  )
}
