'use client'

import { useEffect, useState } from 'react'

export function TypingText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('')
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index >= text.length) return

    const timeout = setTimeout(() => {
      setDisplayed(prev => prev + text[index])
      setIndex(prev => prev + 1)
    }, 50)

    return () => clearTimeout(timeout)
  }, [index, text])

  return (
    <h1 className="text-2xl font-bold">
      {displayed}
      <span className="animate-pulse">|</span>
    </h1>
  )
}

//Simplemente para el efecto al inicio de la página