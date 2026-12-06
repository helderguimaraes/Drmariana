import { CONTATO, SITE } from '../lib/site-data'

const ANO_ATUAL = new Date().getFullYear()

export default function Footer() {
  const ano = ANO_ATUAL
  return (
    <footer className="bg-cacau-900 py-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img
              src="/logo.webp"
              alt={`Logo ${SITE.nome} — ${SITE.titulo}`}
              className="h-14 w-14 rounded-full object-cover ring-2 ring-mint-500"
            />
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold">{SITE.nome}</span>
              <span className="block text-xs font-semibold tracking-[0.2em] text-blush-300 uppercase">
                {SITE.titulo}
              </span>
            </span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80" aria-label="Links do rodapé">
            <a href="#sobre" className="transition hover:text-white">Sobre</a>
            <a href="#servicos" className="transition hover:text-white">Serviços</a>
            <a href="#como-funciona" className="transition hover:text-white">Como funciona</a>
            <a href="#faq" className="transition hover:text-white">Perguntas</a>
            <a href="#contato" className="transition hover:text-white">Contato</a>
          </nav>
        </div>
        <div className="mt-10 border-t border-white/15 pt-6 text-sm text-white/60">
          <p>
            {SITE.nome} — {SITE.titulo} • {CONTATO.cidade} • CRO: {CONTATO.cro}
          </p>
          <p className="mt-2">
            © {ano} {SITE.nome}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
