'use client'

import Link from 'next/link'
import { useTasks } from '@/context/TaskContext'

export default function TasksPage() {
  const { tasks } = useTasks()

  return (
    <div className="space-y-4">
      {tasks.map(task => (
        <div key={task.id} className="border p-4 rounded">
          <h3>{task.title}</h3>
          <p>Estado: {task.status}</p>

          <Link
            href={`/task/detail?taskId=${task.id}`}
            className="text-blue-600"
          >
            Ver detalles
          </Link>
        </div>
      ))}
    </div>
  )
}
