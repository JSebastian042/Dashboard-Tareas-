import { NextResponse } from 'next/server'
import { tasks } from '@/data/tasks'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json(tasks)
}
