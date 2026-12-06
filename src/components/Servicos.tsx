import { SERVICOS } from '../lib/site-data'
import SectionHeading from './SectionHeading'

export default function Servicos() {
  return (
    <section id="servicos" className="bg-areia-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Serviços"
          title="Cuidados para o seu sorriso"
          subtitle="Tratamentos feitos com técnica e gentileza — do check-up de rotina à reabilitação do sorriso."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICOS.map((servico) => (
            <article
              key={servico.titulo}
              className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-areia-200 transition hover:shadow-md"
            >
              <span
                aria-hidden="true"
                className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-mint-100 text-xl text-mint-700"
              >
                {servico.icone}
              </span>
              <h3 className="font-display text-xl font-semibold text-cacau-900">
                {servico.titulo}
              </h3>
              <p className="mt-3 leading-relaxed text-cacau-500">{servico.descricao}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-cacau-400">
          Valores e formas de pagamento: [a definir] — informados após a avaliação.
        </p>
      </div>
    </section>
  )
}
