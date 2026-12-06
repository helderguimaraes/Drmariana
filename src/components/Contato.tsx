import { CONTATO, SITE } from '../lib/site-data'

const CANAIS = [
  {
    rotulo: 'WhatsApp',
    valor: CONTATO.whatsappExibicao,
    acao: 'Chamar no WhatsApp',
    href: CONTATO.whatsappUrl,
    icone: '💬',
  },
  {
    rotulo: 'Instagram',
    valor: CONTATO.instagram,
    acao: 'Seguir no Instagram',
    href: CONTATO.instagramUrl,
    icone: '📷',
  },
  {
    rotulo: 'Endereço',
    valor: `${CONTATO.cidade} — ${CONTATO.endereco}`,
    acao: null,
    href: null,
    icone: '📍',
  },
  {
    rotulo: 'Horário de atendimento',
    valor: CONTATO.horario,
    acao: null,
    href: null,
    icone: '🕐',
  },
]

export default function Contato() {
  return (
    <section id="contato" className="bg-mint-700 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-mint-200 uppercase">
            Contato
          </p>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Vamos agendar a sua avaliação?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mint-100">
            Chame no WhatsApp ou no Instagram — {SITE.nome} responde pessoalmente
            e marca o melhor horário para você.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CANAIS.map((canal) => (
            <div
              key={canal.rotulo}
              className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur"
            >
              <span aria-hidden="true" className="text-2xl">
                {canal.icone}
              </span>
              <h3 className="mt-4 text-sm font-bold tracking-wider text-mint-200 uppercase">
                {canal.rotulo}
              </h3>
              <p className="mt-2 font-semibold break-words">{canal.valor}</p>
              {canal.acao && canal.href ? (
                <a
                  href={canal.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-sm font-bold text-mint-800 transition hover:bg-mint-100"
                >
                  {canal.acao} →
                </a>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={CONTATO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-mint-800 shadow-lg transition hover:bg-mint-100"
          >
            Agendar pelo WhatsApp — {CONTATO.whatsappExibicao}
          </a>
        </div>
      </div>
    </section>
  )
}
