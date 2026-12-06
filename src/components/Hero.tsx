import { CONTATO, SITE, whatsappDefinido } from '../lib/site-data'

export default function Hero() {
  return (
    <section id="inicio" className="bg-areia-50">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-mint-100 px-4 py-1.5 text-sm font-semibold text-mint-800">
            <span aria-hidden="true">✦</span> Odontologia com atendimento humanizado
          </p>
          <h1 className="font-display text-4xl leading-tight font-semibold text-cacau-900 sm:text-5xl lg:text-6xl">
            Seu sorriso cuidado com calma e carinho
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cacau-500">
            {SITE.descricao} Aqui, cada consulta tem o seu tempo: você é ouvida,
            entende cada passo do tratamento e sai daqui sorrindo — sem medo e sem pressa.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={whatsappDefinido ? CONTATO.whatsappUrl : '#contato'}
              className="rounded-full bg-mint-600 px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-mint-700"
            >
              Agendar pelo WhatsApp
            </a>
            <a
              href="#servicos"
              className="rounded-full border-2 border-mint-600 px-6 py-3.5 text-base font-semibold text-mint-700 transition hover:bg-mint-50"
            >
              Conhecer os serviços
            </a>
          </div>
          <p className="mt-6 text-sm text-cacau-400">
            Primeira avaliação com tempo para conversar e tirar todas as suas dúvidas.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-areia-200">
            <img
              src="/ilustracao-hero.svg"
              alt="Ilustração: a Dra. Mariana cuidando de um dente sorridente"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-6 rounded-2xl bg-white px-5 py-4 shadow-lg ring-1 ring-areia-200">
            <p className="font-display text-lg font-semibold text-cacau-800">
              Atendimento acolhedor
            </p>
            <p className="text-sm text-cacau-500">para adultos e crianças</p>
          </div>
        </div>
      </div>
    </section>
  )
}
