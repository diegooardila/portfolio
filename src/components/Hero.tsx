'use client'

import Navbar from './Navbar'
import AnimatedHeading from './AnimatedHeading'
import FadeIn from './FadeIn'

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col">
      {/* ── Video Background ── */}
      <div className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
            type="video/mp4"
          />
        </video>
        {/* Bottom fade gradient towards the next section */}
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </div>

      {/* ── Content on top ── */}
      <div
        className="relative flex flex-col h-full px-6 md:px-12 lg:px-16"
        style={{ zIndex: 1 }}
      >
        <Navbar />

        {/* Push content to bottom */}
        <div className="flex-1 flex flex-col justify-end pb-12 lg:pb-16">
          <div className="lg:grid lg:grid-cols-2 lg:items-end flex flex-col gap-8">

            {/* ── Left column ── */}
            <div>
              <AnimatedHeading
                text={"Construyo ideas\nen código."}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4 text-white"
              />

              <FadeIn delay={800} duration={1000}>
                <p className="text-base md:text-lg text-gray-300 mb-5">
                  Estudiante de desarrollo de software apasionado por crear
                  soluciones reales para personas reales.
                </p>
              </FadeIn>

              <FadeIn delay={1200} duration={1000} className="flex flex-wrap gap-4">
                <a
                  href="#proyectos"
                  className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 no-underline"
                >
                  Ver proyectos
                </a>
                <a
                  href="#contacto"
                  className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-colors duration-200 no-underline"
                >
                  Hablemos
                </a>
              </FadeIn>
            </div>

            {/* ── Right column – tag ── */}
            <FadeIn
              delay={1400}
              duration={1000}
              className="flex items-end justify-start lg:justify-end"
            >
              <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl">
                <p className="text-lg md:text-xl lg:text-2xl font-light">
                  Frontend. Backend. Soluciones.
                </p>
              </div>
            </FadeIn>

          </div>
        </div>
      </div>
    </section>
  )
}
