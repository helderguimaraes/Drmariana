import { useState } from 'react'
import { FAQ } from '../lib/site-data'
import SectionHeading from './SectionHeading'

export default function Faq() {
  const [aberta, setAberta] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Perguntas frequentes"
          title="Tire suas dúvidas"
          subtitle="As dúvidas mais comuns — se a sua não estiver aqui, chame no WhatsApp."
        />
        <div className="space-y-3">
          {FAQ.map((item, indice) => {
            const estaAberta = aberta === indice
            return (
              <div
                key={item.pergunta}
                className="overflow-hidden rounded-2xl ring-1 ring-areia-200"
              >
                <button
                  type="button"
                  onClick={() => setAberta(estaAberta ? null : indice)}
                  aria-expanded={estaAberta}
                  className="flex w-full items-center justify-between gap-4 bg-areia-50 px-6 py-4 text-left transition hover:bg-areia-100"
                >
                  <span className="font-display text-lg font-semibold text-cacau-900">
                    {item.pergunta}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-100 text-lg font-bold text-mint-700"
                  >
                    {estaAberta ? '−' : '+'}
                  </span>
                </button>
                {estaAberta ? (
                  <p className="bg-white px-6 py-5 leading-relaxed text-cacau-600">
                    {item.resposta}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
