import './globals.css'
import { TaskProvider } from '@/context/TaskContext'


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        <TaskProvider>
          <main style={{ padding: '16px' }}>
            {children}
          </main>
        </TaskProvider>
      </body>
    </html>
  )
}
