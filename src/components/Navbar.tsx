'use client'

export default function Navbar() {
  return (
    <nav className="px-6 md:px-12 lg:px-16 pt-6">
      <div className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <span className="text-2xl font-semibold tracking-tight">DA</span>

        {/* Center links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {['Sobre mí', 'Proyectos', 'Contacto'].map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="text-sm text-white hover:text-gray-300 transition-colors duration-200 no-underline"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contacto"
          className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-200 no-underline"
        >
          Hablemos
        </a>
      </div>
    </nav>
  )
}
