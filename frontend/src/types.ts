export interface TaskItem {
  id: number
  title: string
  description: string | null
  dueDate: string | null
  isCompleted: boolean
  createdAtUtc: string
}

export interface CreateTaskRequest {
  title: string
  description?: string | null
  dueDate?: string | null
}

export interface UpdateTaskRequest {
  title: string
  description?: string | null
  dueDate?: string | null
}

export interface UpdateTaskCompletionRequest {
  isCompleted: boolean
}
