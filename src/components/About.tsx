'use client'

import { useEffect, useRef } from 'react'
import TerminalCard from './TerminalCard'

const details = [
  { label: 'Semestre', value: '6to semestre – Ingeniería de Sistemas' },
  { label: 'Enfoque', value: 'Frontend · Backend · Producto' },
  { label: 'Stack principal', value: 'Next.js · React · Supabase · Tailwind' },
  { label: 'Ubicación', value: 'Barranquilla, Colombia' },
]

export default function About() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0')
            entry.target.classList.remove('opacity-0', 'translate-y-12')
            // Eliminate inline transitionDelay after animation to avoid hover conflicts if any exist
            setTimeout(() => {
              if (entry.target instanceof HTMLElement) {
                entry.target.style.transitionDelay = '0ms'
              }
            }, 700)
            observerRef.current?.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    const elements = document.querySelectorAll('.about-reveal')
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <section
      id="sobre-mí"
      className="border-t border-white/[0.06] px-6 md:px-12 lg:px-16 py-24"
    >
      <p className="about-reveal opacity-0 translate-y-12 transition-all duration-700 ease-out text-xs font-medium tracking-widest uppercase text-gray-500 mb-10" style={{ transitionDelay: '0ms' }}>
        Sobre mí
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Bio */}
        <div 
          className="lg:col-span-7 about-reveal opacity-0 translate-y-12 transition-all duration-700 ease-out flex items-center"
          style={{ transitionDelay: '150ms' }}
        >
          <TerminalCard />
        </div>

        {/* Right Column: Details */}
        <div className="lg:col-span-5 flex flex-col gap-8 w-full lg:w-auto mt-8 lg:mt-0 lg:pl-10 lg:pt-4">
          {details.map((d, index) => (
            <div
              key={d.label}
              className="about-reveal opacity-0 translate-y-12 transition-all duration-700 ease-out border-l border-white/10 pl-5"
              style={{ transitionDelay: `${450 + index * 100}ms` }}
            >
              <p className="text-[0.7rem] text-gray-600 font-medium uppercase tracking-widest mb-1">
                {d.label}
              </p>
              <p className="text-base text-gray-200">{d.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
