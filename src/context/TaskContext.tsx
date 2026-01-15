'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { getTasks, updateTaskStatus } from '@/services/tasks'


type Task = {
  id: string
  title: string
  status: 'Pending' | 'InProgress' | 'Completed'
  dueDate?: string
}

type TaskContextType = {
  tasks: Task[]
  updateTaskStatus: (id: string, status: Task['status']) => void
}

const TaskContext = createContext<TaskContextType | null>(null)

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data))
  }, [])

  const updateTaskStatus = (id: string, status: Task['status']) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, status } : task
      )
    )
  }

  return (
    <TaskContext.Provider value={{ tasks, updateTaskStatus }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks debe usarse dentro de TaskProvider')
  }
  return context
}
