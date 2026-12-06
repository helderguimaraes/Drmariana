import SectionHeading from './SectionHeading'

const PASSOS = [
  {
    numero: '1',
    titulo: 'Chame no WhatsApp',
    descricao:
      'Envie uma mensagem contando o que você precisa. O atendimento é direto e sem burocracia.',
  },
  {
    numero: '2',
    titulo: 'Agende sua avaliação',
    descricao:
      'Escolhemos juntas o melhor dia e horário. Você recebe a confirmação e as orientações da visita.',
  },
  {
    numero: '3',
    titulo: 'Venha com calma',
    descricao:
      'Na consulta, tudo é explicado antes de começar. Você sai com um plano claro — e sorrindo.',
  },
]

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Como funciona"
          title="Agendar é simples"
          subtitle="Três passos e você já está com a sua avaliação marcada."
        />
        <ol className="grid gap-6 md:grid-cols-3">
          {PASSOS.map((passo) => (
            <li
              key={passo.numero}
              className="relative rounded-3xl bg-mint-50 p-7 ring-1 ring-mint-100"
            >
              <span
                aria-hidden="true"
                className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-mint-600 font-display text-xl font-bold text-white"
              >
                {passo.numero}
              </span>
              <h3 className="font-display text-xl font-semibold text-cacau-900">
                {passo.titulo}
              </h3>
              <p className="mt-3 leading-relaxed text-cacau-500">{passo.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
