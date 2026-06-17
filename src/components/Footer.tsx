export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 md:px-12 lg:px-16 py-6 flex justify-between items-center text-gray-600 text-sm">
      <span>Diego Ardila © {new Date().getFullYear()}</span>
      <span>Barranquilla, Colombia</span>
    </footer>
  )
}
