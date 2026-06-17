'use client'

import { useState, useEffect } from 'react'

const lines = [
  { text: 'guest@diego:~$ whoami', isCommand: true },
  { text: 'Diego Ardila — Estudiante de Ingeniería de Sistemas (6to semestre)', isCommand: false },
  { text: 'guest@diego:~$ cat vision.txt', isCommand: true },
  { text: '"Me muevo entre el código y las ideas de negocio porque creo que la tecnología vale cuando resuelve algo real."', isCommand: false },
  { text: 'guest@diego:~$ echo $MINDSET', isCommand: true },
  { text: '"Comprometido con lo que prometo, curioso por naturaleza, y siempre buscando la forma de hacer las cosas mejor."', isCommand: false },
  { text: 'guest@diego:~$ ./status.sh', isCommand: true },
  { text: '> Activo, listo para nuevos retos.', isCommand: false }
]

export default function TerminalCard() {
  const [displayedLines, setDisplayedLines] = useState<{text: string, isCommand: boolean}[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)

  // We add a small delay before it starts typing everything
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasStarted(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!hasStarted) return

    let timeout: NodeJS.Timeout

    if (currentLineIndex < lines.length) {
      const currentLine = lines[currentLineIndex]
      
      if (currentLine.isCommand) {
        setIsTyping(true)
        if (currentCharIndex < currentLine.text.length) {
          timeout = setTimeout(() => {
            setCurrentCharIndex(prev => prev + 1)
          }, Math.random() * 40 + 20) // Random typing speed between 20-60ms per char
        } else {
          // Finished typing command, wait a bit then show the result
          setIsTyping(false)
          timeout = setTimeout(() => {
            setDisplayedLines(prev => [...prev, currentLine])
            setCurrentLineIndex(prev => prev + 1)
            setCurrentCharIndex(0)
          }, 300)
        }
      } else {
        // Output lines appear instantly like real terminal output
        setIsTyping(false)
        timeout = setTimeout(() => {
          setDisplayedLines(prev => [...prev, currentLine])
          setCurrentLineIndex(prev => prev + 1)
        }, 100)
      }
    } else {
      setIsTyping(false)
    }

    return () => clearTimeout(timeout)
  }, [currentLineIndex, currentCharIndex, hasStarted])

  return (
    <div className="rounded-xl border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md shadow-2xl overflow-hidden w-full liquid-glass group">
      {/* Header macOS Style */}
      <div className="flex items-center px-4 py-3 border-b border-white/5 bg-white/[0.03]">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="text-xs text-gray-500 font-mono ml-4 select-none">guest@diego:~</div>
      </div>
      
      {/* Body Terminal */}
      <div className="p-5 sm:p-6 font-mono text-sm leading-relaxed text-gray-300 flex flex-col gap-3 min-h-[280px]">
        {displayedLines.map((line, i) => (
          <div key={i} className={`${line.isCommand ? 'text-green-400' : 'text-gray-300'}`}>
            {line.text}
          </div>
        ))}
        
        {/* Current typing line */}
        {currentLineIndex < lines.length && lines[currentLineIndex].isCommand && hasStarted && (
          <div className="text-green-400">
            {lines[currentLineIndex].text.substring(0, currentCharIndex)}
            {/* Blinking block cursor while typing */}
            <span className="w-[8px] h-[16px] inline-block bg-gray-400 ml-1 align-middle opacity-80 animate-pulse"></span>
          </div>
        )}

        {/* Initial cursor before starting */}
        {!hasStarted && (
          <div className="text-green-400">
            guest@diego:~$ <span className="w-[8px] h-[16px] inline-block bg-gray-400 ml-1 align-middle opacity-80 animate-pulse"></span>
          </div>
        )}
        
        {/* Blinking block cursor when completely done */}
        {currentLineIndex >= lines.length && (
          <div className="text-green-400 mt-1">
            guest@diego:~$ <span className="w-[8px] h-[16px] inline-block bg-gray-400 ml-1 align-middle opacity-80 animate-pulse"></span>
          </div>
        )}
      </div>
    </div>
  )
}
