'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useTasks } from '@/context/TaskContext'

export default function TaskDetailPage() {
  const searchParams = useSearchParams()
  const taskId = searchParams.get('taskId')

  const { tasks, updateTaskStatus } = useTasks()

  
  const [error, setError] = useState('')

  const task = tasks.find(t => t.id === taskId)

  if (!taskId) {
    return <p>Selecciona una tarea</p>
  }

  if (!task) {
    return <p>Cargando tarea...</p>
  }

  const handleChangeStatus = (newStatus: typeof task.status) => {
    setError('')

    if (task.status === 'Completed') {
      setError('Una tarea completada no se puede modificar')
      return
    }

    if (task.status === 'Pending' && newStatus === 'Completed') {
      setError(
        'No se puede pasar una tarea de Pending a Completed directamente'
      )
      return
    }

    updateTaskStatus(task.id, newStatus)
  }

  return (
    <div className="space-y-4">
      <Link href="/task" className="text-blue-600 underline">
        ← Volver a la lista
      </Link>

      <h1 className="text-xl font-bold">{task.title}</h1>

      <p>
        <strong>Estado:</strong> {task.status}
      </p>

      <p>
        <strong>Fecha límite:</strong> {task.dueDate ?? 'Sin fecha'}</p>

      <div className="flex gap-2">
        <button
          onClick={() => handleChangeStatus('InProgress')}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Marcar en progreso
        </button>

        <button
          onClick={() => handleChangeStatus('Completed')}
          className="px-3 py-1 bg-green-600 text-white rounded"
        >
          Marcar como completada
        </button>
      </div>

      {error && <p className="text-red-600 font-medium">{error}</p>}
    </div>
  )
}
