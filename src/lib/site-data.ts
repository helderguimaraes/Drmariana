/**
 * Dados do site — Dra. Mariana Santos — Odontologia
 *
 * Dados reais já confirmados (06/12/2026): WhatsApp, Instagram, cidade e CRO.
 * Ainda sem confirmar — seguem como "[a definir]": endereço completo
 * e horário de atendimento. Nunca inventar esses dados.
 */

export const SITE = {
  nome: 'Dra. Mariana Santos',
  titulo: 'Odontologia',
  tagline: 'Cuidado suave para o seu sorriso',
  descricao:
    'Odontologia com escuta, calma e carinho — para você cuidar do sorriso sem medo e sem pressa.',
} as const

/**
 * DADOS A DEFINIR — preencher com as informações reais da Dra. Mariana.
 * Enquanto estiverem como "[a definir]", o site exibe o marcador
 * visivelmente, para ninguém confundir com um dado real.
 */
export const CONTATO = {
  /** Número do WhatsApp com DDD, só dígitos. */
  whatsappNumero: '5534996770317',
  /** Número formatado para exibição. */
  whatsappExibicao: '+55 34 99677-0317',
  /** Link do WhatsApp. */
  whatsappUrl: 'https://wa.me/5534996770317',
  /** Endereço do consultório — ainda não informado. */
  endereco: '[a definir]',
  /** Cidade / bairro do consultório. */
  cidade: 'Prata, Minas Gerais',
  /** Perfil do Instagram. */
  instagram: '@dra.marianassantos_',
  /** Link do Instagram. */
  instagramUrl: 'https://www.instagram.com/dra.marianassantos_/',
  /** Número do CRO — confirmado pelo Helder em 06/12/2026. */
  cro: 'CRO-MG 47729',
  /** Horário de atendimento — ainda não informado. */
  horario: '[a definir]',
} as const

/** O botão de agendamento só vira um link real quando o WhatsApp for definido. */
export const whatsappDefinido =
  (CONTATO.whatsappNumero as string) !== '[a definir]'

export interface Servico {
  titulo: string
  descricao: string
  icone: string
}

export const SERVICOS: Servico[] = [
  {
    titulo: 'Limpeza e prevenção',
    descricao:
      'Profilaxia completa, remoção de tártaro e orientação de higiene para manter a saúde bucal em dia.',
    icone: '✦',
  },
  {
    titulo: 'Clareamento dental',
    descricao:
      'Clareamento feito com acompanhamento profissional, com cuidado para não agredir o esmalte nem causar sensibilidade.',
    icone: '✦',
  },
  {
    titulo: 'Ortodontia',
    descricao:
      'Alinhamento dos dentes com planejamento individual, para um sorriso bonito e uma mordida saudável.',
    icone: '✦',
  },
  {
    titulo: 'Implantes',
    descricao:
      'Reposição de dentes perdidos com implantes, devolvendo função, conforto e confiança ao sorrir.',
    icone: '✦',
  },
  {
    titulo: 'Restaurações',
    descricao:
      'Restaurações discretas e duráveis para tratar cáries e devolver a forma e a função natural do dente.',
    icone: '✦',
  },
  {
    titulo: 'Odontopediatria',
    descricao:
      'Atendimento com paciência e carinho para as crianças criarem uma relação tranquila com o dentista desde cedo.',
    icone: '✦',
  },
]

export interface PerguntaFrequente {
  pergunta: string
  resposta: string
}

export const FAQ: PerguntaFrequente[] = [
  {
    pergunta: 'A consulta dói?',
    resposta:
      'Não. O atendimento é feito com calma e cuidado, explicando cada passo antes de começar. Se você tem medo de dentista, avise no agendamento — o ritmo da consulta respeita você.',
  },
  {
    pergunta: 'De quanto em quanto tempo devo fazer limpeza?',
    resposta:
      'Em geral, a cada 6 meses. Na primeira avaliação, a Dra. Mariana indica a frequência ideal para o seu caso.',
  },
  {
    pergunta: 'Como funciona a primeira consulta?',
    resposta:
      'Na primeira visita é feita uma avaliação completa: conversa sobre a sua saúde bucal, exame clínico e um plano de tratamento explicado com calma, sem pressa e sem surpresa.',
  },
  {
    pergunta: 'Vocês atendem crianças?',
    resposta:
      'Sim. O atendimento infantil é feito com paciência e linguagem adequada para cada idade, para a criança se sentir segura.',
  },
  {
    pergunta: 'Quais são os valores e as formas de pagamento?',
    resposta:
      'Os valores variam conforme o tratamento e são informados após a avaliação. Formas de pagamento: [a definir] — consulte no agendamento.',
  },
  {
    pergunta: 'Preciso agendar ou posso só chegar?',
    resposta:
      'O atendimento é com hora marcada, para que cada paciente tenha o tempo e a atenção que merece. Agende pelo WhatsApp.',
  },
]
