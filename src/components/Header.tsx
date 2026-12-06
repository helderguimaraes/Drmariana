import { CONTATO, SITE, whatsappDefinido } from '../lib/site-data'

const NAV = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#faq', label: 'Perguntas' },
  { href: '#contato', label: 'Contato' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-areia-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/logo.webp"
            alt={`Logo ${SITE.nome} — ${SITE.titulo}`}
            className="h-12 w-12 rounded-full object-cover ring-2 ring-mint-200"
          />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-cacau-800">
              {SITE.nome}
            </span>
            <span className="block text-xs font-semibold tracking-[0.2em] text-blush-500 uppercase">
              {SITE.titulo}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-cacau-600 transition hover:text-mint-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappDefinido ? CONTATO.whatsappUrl : '#contato'}
          className="rounded-full bg-mint-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-mint-700 sm:px-5"
        >
          Agendar consulta
        </a>
      </div>
    </header>
  )
}
