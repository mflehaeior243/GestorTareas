import { useState } from 'react'
import type { FormEvent } from 'react'
import type { CreateTaskRequest, TaskItem } from '../types'

interface TaskFormProps {
  task?: TaskItem
  onSubmit: (data: CreateTaskRequest) => Promise<void>
  onCancel: () => void
}

const TITLE_MAX_LENGTH = 150
const DESCRIPTION_MAX_LENGTH = 500

export function TaskForm({ task, onSubmit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const isEditing = task !== undefined

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError('El título es obligatorio.')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      const trimmedDescription = description.trim()
      await onSubmit({
        title: trimmedTitle,
        description: trimmedDescription ? trimmedDescription : null,
        dueDate: dueDate ? dueDate : null,
      })
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'No se pudo guardar la tarea',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h3>{isEditing ? 'Editar tarea' : 'Nueva tarea'}</h3>

      <label className="form-field">
        <span>Título</span>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={TITLE_MAX_LENGTH}
          disabled={submitting}
          autoFocus
        />
      </label>

      <label className="form-field">
        <span>Descripción (opcional)</span>
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={DESCRIPTION_MAX_LENGTH}
          rows={3}
          disabled={submitting}
        />
      </label>

      <label className="form-field">
        <span>Fecha de vencimiento (opcional)</span>
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          disabled={submitting}
        />
      </label>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancelar
        </button>
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting
            ? 'Guardando...'
            : isEditing
              ? 'Guardar cambios'
              : 'Crear tarea'}
        </button>
      </div>
    </form>
  )
}
