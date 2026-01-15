export type TaskStatus = 'Pending' | 'InProgress' | 'Completed'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  dueDate?: string
}