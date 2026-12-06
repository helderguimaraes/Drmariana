import SectionHeading from './SectionHeading'

/**
 * DEPOIMENTOS — seção pronta, mas VAZIA de propósito.
 *
 * Regra do projeto: NUNCA inventar depoimentos, nomes de pacientes ou
 * histórias. Só adicionar aqui depoimentos reais, enviados pela
 * Dra. Mariana com autorização de quem escreveu.
 *
 * Quando houver depoimentos reais, criar um array DEPOIMENTOS em
 * src/lib/site-data.ts e renderizar um card por depoimento neste lugar.
 */
export default function Depoimentos() {
  return (
    <section id="depoimentos" className="bg-blush-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem já sorriu por aqui"
          subtitle="Histórias reais de pacientes — contadas por eles."
        />
        <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-blush-300 bg-white/70 p-10 text-center">
          <p className="font-display text-xl font-semibold text-cacau-800">
            Os depoimentos reais dos pacientes aparecerão aqui.
          </p>
          <p className="mt-3 leading-relaxed text-cacau-500">
            Espaço reservado para histórias verdadeiras, com autorização de quem
            as contou. Nada aqui é inventado.
          </p>
        </div>
      </div>
    </section>
  )
}
