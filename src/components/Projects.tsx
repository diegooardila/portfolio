'use client'

import { useEffect, useRef } from 'react'

const projects = [
  {
    number: '01',
    name: 'Plataforma CUL',
    desc: 'Plataforma de gestión de cursos electivos para la Corporación Universitaria Latinoamericana. Permite a estudiantes y docentes gestionar inscripciones y seguimiento académico.',
    tags: ['Next.js', 'Supabase', 'Tailwind', 'Educación'],
    href: 'https://plataformacul-5oqjxx913-diegooardilas-projects.vercel.app',
  },
  {
    number: '02',
    name: 'Las Vegas Carwash',
    desc: 'Sitio web donde los clientes consultan servicios y costos de lavado de automóviles. Diseño limpio, accesible desde cualquier dispositivo.',
    tags: ['React', 'Tailwind', 'Negocio local'],
    href: 'https://las-vegas-carwash.vercel.app/',
  },
  {
    number: '03',
    name: 'Delicias Barranquilla',
    desc: 'SaaS para comercios que agiliza el proceso de compra de los clientes y permite llevar métricas de ventas de forma organizada. Integración con Supabase y Stripe.',
    tags: ['Next.js', 'Supabase', 'Stripe', 'SaaS'],
    href: 'https://restaurante-delicias-git-main-diegooardilas-projects.vercel.app/',
  },
]

export default function Projects() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0')
            entry.target.classList.remove('opacity-0', 'translate-y-16')
            // Eliminate inline transitionDelay after animation to avoid conflicts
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
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    const elements = document.querySelectorAll('.scroll-reveal')
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <section
      id="proyectos"
      className="bg-black px-6 md:px-12 lg:px-16 py-24"
    >
      <p className="text-xs font-medium tracking-widest uppercase text-gray-500 mb-3">
        Trabajo
      </p>
      <h2
        className="text-3xl md:text-4xl font-normal mb-12 text-white"
        style={{ letterSpacing: '-0.03em' }}
      >
        Proyectos desarrollados
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, index) => (
          <div
            key={p.number}
            className="scroll-reveal opacity-0 translate-y-16 transition-all duration-700 ease-out"
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-shine relative liquid-glass border border-white/[0.08] rounded-2xl p-8 flex flex-col gap-4
                         hover:border-white/25 transition-all duration-300 hover:-translate-y-1
                         no-underline text-white group overflow-hidden z-0 h-full"
            >
              {/* Animated Background Elements */}
              <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden rounded-2xl opacity-80">
                <div className="absolute top-[-25%] left-[-25%] w-[100%] h-[100%] bg-white/5 blur-[50px] rounded-full animate-blob"></div>
                <div className="absolute bottom-[-25%] right-[-25%] w-[100%] h-[100%] bg-white/5 blur-[50px] rounded-full animate-blob animation-delay-2000"></div>
                <div className="absolute top-[20%] right-[30%] w-[60%] h-[60%] bg-white/5 blur-[40px] rounded-full animate-blob animation-delay-4000"></div>
              </div>

              <span className="text-xs text-gray-600 font-medium tracking-widest relative z-10">
                {p.number}
              </span>
              <p className="text-xl font-medium relative z-10" style={{ letterSpacing: '-0.02em' }}>
                {p.name}
              </p>
              <p className="text-sm text-gray-400 leading-relaxed flex-1 relative z-10">{p.desc}</p>
              <div className="flex flex-wrap gap-2 relative z-10">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[0.7rem] px-3 py-1 rounded-full border border-white/10 text-gray-400 font-medium tracking-wide bg-black/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="text-sm font-medium text-white mt-1 group-hover:translate-x-1 transition-transform duration-200 inline-block relative z-10">
                Ver proyecto →
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
