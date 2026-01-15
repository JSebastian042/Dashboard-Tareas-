import Link from 'next/link'
import { TypingText } from '@/components/TypingText'

export default function HomePage() {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-6">
      <TypingText text="Bienvenido al gestor de tareas" />

      <Link
        href="/task"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Ver tareas
      </Link>
    </div>
  )
}
