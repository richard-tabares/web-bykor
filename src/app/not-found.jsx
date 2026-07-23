import Link from 'next/link'

export const metadata = {
  title: '404 — Página no encontrada | Bykor',
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="text-8xl font-black text-white/5">404</span>
      <h1 className="-mt-4 text-2xl font-bold text-white">Página no encontrada</h1>
      <p className="mt-2 text-gray-400">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-bykor-accent px-8 py-3 text-sm font-semibold text-bykor-primary transition-all hover:bg-bykor-accent/90"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
