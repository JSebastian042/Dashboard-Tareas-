import { Task } from '@/types/task'

const BASE_URL = '/api/tasks'

export async function getTasks(): Promise<Task[]> {
  try {
    const res = await fetch(BASE_URL)

    if (!res.ok) {
      throw new Error('No se pudieron cargar las tareas')
    }

    return await res.json()
  } catch (error) {
    console.error(error)
    throw new Error('Error conectando con el servidor')
  }
}

export async function getTaskById(id: string): Promise<Task> {
  try {
    const res = await fetch(`${BASE_URL}/${id}`)

    if (!res.ok) {
      throw new Error('Tarea no encontrada')
    }

    return await res.json()
  } catch (error) {
    console.error(error)
    throw new Error('No se pudo obtener la tarea')
  }
}

export async function updateTaskStatus(id: string, status: Task['status']) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    })

    if (!res.ok) {
      throw new Error('No se pudo actualizar la tarea')
    }

    return await res.json()
  } catch (error) {
    console.error(error)
    throw new Error('Error actualizando tarea')
  }
}
