import { CONTATO, SITE } from '../lib/site-data'
import SectionHeading from './SectionHeading'

const FATOS = [
  { rotulo: 'Profissional', valor: SITE.nome },
  { rotulo: 'CRO', valor: CONTATO.cro },
  { rotulo: 'Atendimento', valor: 'Adultos e crianças' },
  { rotulo: 'Cidade', valor: CONTATO.cidade },
]

export default function Sobre() {
  return (
    <section id="sobre" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Sobre a doutora"
          title="Quem cuida de você"
          subtitle="Um atendimento que começa pela escuta — e continua com técnica, calma e respeito ao seu tempo."
        />
        <div className="grid items-start gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-cacau-600">
              A {SITE.nome} acredita que ir ao dentista pode ser uma experiência
              tranquila. Por isso, cada consulta é feita sem pressa: ela explica o
              que vai fazer, ouve as suas dúvidas e só começa quando você se sentir
              segura.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-cacau-600">
              O cuidado vai além do tratamento — é acompanhar a saúde do seu sorriso
              ao longo do tempo, com prevenção, orientação e um plano feito para você.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-cacau-600">
              Se você tem medo de dentista, teve uma experiência ruim ou adiou o
              cuidado por anos: aqui, você pode recomeçar com calma.
            </p>
          </div>
          <div className="rounded-3xl bg-areia-50 p-6 ring-1 ring-areia-200 lg:col-span-2">
            <h3 className="font-display text-xl font-semibold text-cacau-900">
              Em resumo
            </h3>
            <dl className="mt-5 space-y-4">
              {FATOS.map((fato) => (
                <div key={fato.rotulo} className="flex items-baseline justify-between gap-4 border-b border-areia-200 pb-3 last:border-0 last:pb-0">
                  <dt className="text-sm font-semibold text-cacau-400">{fato.rotulo}</dt>
                  <dd className="text-right text-sm font-semibold text-cacau-800">{fato.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
