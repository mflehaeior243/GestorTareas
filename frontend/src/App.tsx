import { useEffect, useState } from 'react'
import './App.css'
import { Summary } from './components/Summary'
import { TaskCard } from './components/TaskCard'
import { TaskForm } from './components/TaskForm'
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
  updateTaskCompletion,
} from './services/taskService'
import type { CreateTaskRequest, TaskItem } from './types'

type FormMode =
  | { type: 'closed' }
  | { type: 'create' }
  | { type: 'edit'; task: TaskItem }

function App() {
  const [tasks, setTasks] = useState<TaskItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)
  const [busyTaskId, setBusyTaskId] = useState<number | null>(null)
  const [formMode, setFormMode] = useState<FormMode>({ type: 'closed' })

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks()
        setTasks(data)
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'No se pudieron cargar las tareas',
        )
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const completed = tasks.filter((task) => task.isCompleted).length
  const pending = tasks.length - completed

  async function handleCreate(data: CreateTaskRequest) {
    const created = await createTask(data)
    setTasks((current) => [created, ...current])
    setFormMode({ type: 'closed' })
    setActionError(null)
  }

  async function handleEdit(task: TaskItem, data: CreateTaskRequest) {
    await updateTask(task.id, data)
    setTasks((current) =>
      current.map((item) =>
        item.id === task.id
          ? {
              ...item,
              title: data.title,
              description: data.description ?? null,
              dueDate: data.dueDate ?? null,
            }
          : item,
      ),
    )
    setFormMode({ type: 'closed' })
    setActionError(null)
  }

  async function handleToggle(task: TaskItem) {
    setBusyTaskId(task.id)
    setActionError(null)
    try {
      await updateTaskCompletion(task.id, { isCompleted: !task.isCompleted })
      setTasks((current) =>
        current.map((item) =>
          item.id === task.id
            ? { ...item, isCompleted: !item.isCompleted }
            : item,
        ),
      )
    } catch (toggleError) {
      setActionError(
        toggleError instanceof Error
          ? toggleError.message
          : 'No se pudo actualizar la tarea',
      )
    } finally {
      setBusyTaskId(null)
    }
  }

  async function handleDelete(task: TaskItem) {
    if (!window.confirm(`¿Eliminar la tarea «${task.title}»?`)) {
      return
    }

    setBusyTaskId(task.id)
    setActionError(null)
    try {
      await deleteTask(task.id)
      setTasks((current) => current.filter((item) => item.id !== task.id))
    } catch (deleteError) {
      setActionError(
        deleteError instanceof Error
          ? deleteError.message
          : 'No se pudo eliminar la tarea',
      )
    } finally {
      setBusyTaskId(null)
    }
  }

  function handleFormSubmit(data: CreateTaskRequest): Promise<void> {
    if (formMode.type === 'edit') {
      return handleEdit(formMode.task, data)
    }
    return handleCreate(data)
  }

  function handleNewTaskClick() {
    setFormMode((current) =>
      current.type === 'create' ? { type: 'closed' } : { type: 'create' },
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>GestorTareas</h1>
        <p>Organiza tus tareas en un solo lugar</p>
      </header>

      <Summary total={tasks.length} pending={pending} completed={completed} />

      <section className="tasks-section">
        <div className="tasks-header">
          <h2>Mis tareas</h2>
          <button
            type="button"
            className="btn-primary"
            onClick={handleNewTaskClick}
          >
            {formMode.type === 'create' ? 'Cancelar' : 'Nueva tarea'}
          </button>
        </div>

        {formMode.type !== 'closed' && (
          <TaskForm
            key={
              formMode.type === 'edit' ? `edit-${formMode.task.id}` : 'create'
            }
            task={formMode.type === 'edit' ? formMode.task : undefined}
            onSubmit={handleFormSubmit}
            onCancel={() => setFormMode({ type: 'closed' })}
          />
        )}

        {actionError && (
          <p className="action-error" role="alert">
            {actionError}
          </p>
        )}

        {loading && <p className="task-description">Cargando tareas...</p>}

        {!loading && error && (
          <p role="alert">Error al cargar las tareas: {error}</p>
        )}

        {!loading && !error && tasks.length === 0 && (
          <p className="task-description">
            Todavía no hay tareas. Crea la primera con el botón «Nueva tarea».
          </p>
        )}

        {!loading && !error && tasks.length > 0 && (
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                busy={busyTaskId === task.id}
                onEdit={(selected) =>
                  setFormMode({ type: 'edit', task: selected })
                }
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default App
