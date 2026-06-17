'use client'

import { useEffect, useState } from 'react'

interface AnimatedHeadingProps {
  text: string          // use \n for line breaks
  charDelay?: number    // ms between each char
  initialDelay?: number // ms before animation starts
  className?: string
}

export default function AnimatedHeading({
  text,
  charDelay = 30,
  initialDelay = 200,
  className = '',
}: AnimatedHeadingProps) {
  const [visibleCount, setVisibleCount] = useState(0)

  const lines = text.split('\n')

  // Build a flat list of {char, globalIndex} per line
  const allChars: { char: string; line: number; idx: number }[] = []
  lines.forEach((line, li) => {
    ;[...line].forEach((ch, ci) => {
      allChars.push({ char: ch, line: li, idx: allChars.length })
    })
    // add a sentinel for the line break (not counted as visible char)
  })

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    lines.forEach((line, li) => {
      const lineStart = lines.slice(0, li).reduce((s, l) => s + l.length, 0)
      ;[...line].forEach((_, ci) => {
        const globalIdx = lineStart + ci
        const delay = initialDelay + globalIdx * charDelay
        const t = setTimeout(() => setVisibleCount((n) => n + 1), delay)
        timers.push(t)
      })
    })

    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  let runningIdx = 0

  return (
    <h1 className={className} style={{ letterSpacing: '-0.04em' }}>
      {lines.map((line, li) => (
        <span key={li} style={{ display: 'block' }}>
          {[...line].map((ch, ci) => {
            const idx = runningIdx++
            const visible = idx < visibleCount
            return (
              <span
                key={ci}
                style={{
                  display: 'inline-block',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(-18px)',
                  transition: 'opacity 500ms, transform 500ms',
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}
