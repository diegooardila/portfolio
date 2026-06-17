export default function Contact() {
  return (
    <section
      id="contacto"
      className="border-t border-white/[0.06] px-6 md:px-12 lg:px-16 py-24 text-center"
    >
      <p className="text-xs font-medium tracking-widest uppercase text-gray-500 mb-4">
        Contacto
      </p>
      <h2
        className="text-4xl md:text-5xl font-normal text-white mb-4"
        style={{ letterSpacing: '-0.04em' }}
      >
        ¿Tienes un proyecto
        <br />
        en mente?
      </h2>
      <p className="text-gray-500 text-base mb-8">
        Hablemos y construyamos algo juntos.
      </p>
      <a
        href="mailto:d.ardilaandrade@gmail.com"
        className="inline-block bg-white text-black px-10 py-3 rounded-lg font-medium
                   hover:bg-gray-100 transition-colors duration-200 no-underline"
      >
        Escríbeme →
      </a>
    </section>
  )
}
