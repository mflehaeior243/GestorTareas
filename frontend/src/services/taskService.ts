import type {
  CreateTaskRequest,
  TaskItem,
  UpdateTaskCompletionRequest,
  UpdateTaskRequest,
} from '../types'

const API_BASE_URL = 'http://localhost:5298'
const TASKS_ENDPOINT = `${API_BASE_URL}/api/Tasks`

async function buildErrorMessage(response: Response): Promise<string> {
  if (response.status === 404) {
    return 'La tarea solicitada no existe'
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    const problem = (await response.json().catch(() => null)) as {
      title?: string
    } | null
    if (problem?.title) {
      return problem.title
    }
  }

  return `Error HTTP ${response.status}`
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, options)
  } catch {
    throw new Error('No se pudo conectar con el servidor')
  }

  if (!response.ok) {
    throw new Error(await buildErrorMessage(response))
  }

  if (response.status === 204) {
    return undefined as T
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    throw new Error(
      `Respuesta inesperada del servidor (HTTP ${response.status})`,
    )
  }

  return (await response.json()) as T
}

function jsonOptions(method: string, body: unknown): RequestInit {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }
}

export async function getTasks(): Promise<TaskItem[]> {
  return request<TaskItem[]>(TASKS_ENDPOINT)
}

export async function getTaskById(id: number): Promise<TaskItem> {
  return request<TaskItem>(`${TASKS_ENDPOINT}/${id}`)
}

export async function createTask(data: CreateTaskRequest): Promise<TaskItem> {
  return request<TaskItem>(TASKS_ENDPOINT, jsonOptions('POST', data))
}

export async function updateTask(
  id: number,
  data: UpdateTaskRequest,
): Promise<void> {
  await request<void>(`${TASKS_ENDPOINT}/${id}`, jsonOptions('PUT', data))
}

export async function updateTaskCompletion(
  id: number,
  data: UpdateTaskCompletionRequest,
): Promise<void> {
  await request<void>(
    `${TASKS_ENDPOINT}/${id}/completion`,
    jsonOptions('PATCH', data),
  )
}

export async function deleteTask(id: number): Promise<void> {
  await request<void>(`${TASKS_ENDPOINT}/${id}`, { method: 'DELETE' })
}
