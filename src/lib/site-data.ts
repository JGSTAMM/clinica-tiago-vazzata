export interface Article {
  slug: string
  title: string
  description: string
  category: string
  readingTime: string
  datePublished: string
  dateModified: string
  excerpt: string
  content: string[]
  keyTakeaways: string[]
}

export interface TeamMember {
  id: string
  name: string
  role: string
  credentials: string
  quote: string
  bio: string
  photo: string
  actionPhoto: string
  avatar: string
  alt: string
  actionAlt: string
  highlights: string[]
}

export interface SmileAlertOption {
  id: string
  title: string
  subtitle: string
  recommendation: string
  specialist: string
  whatsappUrl: string
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://clinica-tiago-vazzata.vercel.app'

export const SITE_METADATA = {
  title: 'Clínica Tiago Vazzata | Dentista em Passo de Torres SC', // 54 chars (50-60)
  description:
    'Consultório Odontológico Dr. Tiago Vazzata (CRO/SC 9675) em Passo de Torres/SC e Torres/RS. Implantes, próteses, facetas e reabilitação oral. Agende agora!', // 155 chars (120-160)
  canonical: '/',
  name: 'Dr. Tiago B. Vazzata',
  fullName: 'Dr. Tiago Boniatti Vazzata',
  cro: 'CRO/SC 9675',
  epao: 'EPAO 5335',
  clinicName: 'Clínica Tiago Vazzata | Consultório Odontológico',
  phone: '+55 (48) 3548-0846',
  phoneDisplay: '(48) 3548-0846',
  phoneRaw: '554835480846',
  instagram: 'https://www.instagram.com/clinicadr.tiagovazzata',
  instagramHandle: '@clinicadr.tiagovazzata',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Guilherme+Rodrigues+da+Silva%2C+362+-+Centro%2C+Passo+de+Torres+-+SC%2C+88980-000',
  address: {
    street: 'Rua Guilherme Rodrigues da Silva, 362',
    neighborhood: 'Centro',
    city: 'Passo de Torres',
    state: 'SC',
    postalCode: '88980-000',
    country: 'BR',
    fullFormatted:
      'Rua Guilherme Rodrigues da Silva, 362 - Centro, Passo de Torres - SC, CEP 88980-000',
  },
  geo: {
    region: 'BR-SC',
    placename: 'Passo de Torres, Santa Catarina, Brasil',
    latitude: -29.323753,
    longitude: -49.720588,
  },
  hours:
    'Segunda a Sexta: 08:30 às 12:00 e 13:30 às 18:30 | Atendimento com hora marcada',
  developer: {
    name: 'Pixirica Tecnologias',
    url: 'https://pixirica.com',
  },
}

export const LINKS_PAGE_METADATA = {
  title: 'Links e Agendamento | Clínica Tiago Vazzata Dentista SC', // 55 chars (50-60)
  description:
    'Links oficiais da Clínica Tiago Vazzata (EPAO 5335 | CRO/SC 9675): agende avaliação pelo WhatsApp, veja o endereço em Passo de Torres/SC e nosso Instagram.', // 155 chars (120-160)
  canonical: '/links',
}

export const WHATSAPP_LINKS = {
  general: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Cl%C3%ADnica%20Tiago%20Vazzata!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20em%20Passo%20de%20Torres.&utm_source=site&utm_medium=landingpage&utm_content=btn_geral`,
  implants: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dr.%20Tiago!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20Implantes%20Dent%C3%A1rios.&utm_source=site&utm_medium=landingpage&utm_content=btn_implantes`,
  prosthesis: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20equipe%20do%20Dr.%20Tiago!%20Gostaria%20de%20avaliar%20solu%C3%A7%C3%B5es%20em%20Pr%C3%B3teses%20Dent%C3%A1rias.&utm_source=site&utm_medium=landingpage&utm_content=btn_proteses`,
  veneers: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1!%20Tenho%20interesse%20em%20saber%20mais%20sobre%20Facetas%20de%20Porcelana%20com%20naturalidade.&utm_source=site&utm_medium=landingpage&utm_content=btn_facetas`,
  rehab: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dr.%20Tiago!%20Quero%20agendar%20uma%20avalia%C3%A7%C3%A3o%20completa%20de%20Reabilita%C3%A7%C3%A3o%20Oral.&utm_source=site&utm_medium=landingpage&utm_content=btn_reabilitacao`,
  urgency: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1!%20Preciso%20de%20orienta%C3%A7%C3%A3o%20e%20atendimento%20odontol%C3%B3gico%20priorit%C3%A1rio%20na%20Cl%C3%ADnica%20Tiago%20Vazzata.&utm_source=site&utm_medium=landingpage&utm_content=btn_urgencia`,
  routine: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1!%20Quero%20agendar%20minha%20consulta%20de%20avalia%C3%A7%C3%A3o%20e%20revis%C3%A3o%20na%20Cl%C3%ADnica%20Tiago%20Vazzata.&utm_source=site&utm_medium=landingpage&utm_content=btn_revisao`,
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'dr-tiago',
    name: 'Dr. Tiago B. Vazzata',
    role: 'Responsável Técnico • Cirurgião-Dentista',
    credentials: 'CRO/SC 9675 • EPAO 5335',
    quote:
      'Ver a transformação. Não é só o dente que muda, é o sorriso, a postura, a autoestima. Devolver confiança, isso é o que move Dr. Tiago.',
    bio: 'Cirurgião-Dentista e Responsável Técnico da Clínica Tiago Vazzata (EPAO 5335), dedica sua prática clínica à Reabilitação Oral, Implantes Dentários e Estética Dental com foco na naturalidade e na saúde integral do paciente.',
    photo: '/images/dr-tiago-retrato.jpg',
    actionPhoto: '/images/dr-tiago-atendimento.jpg',
    avatar: '/images/dr-tiago-avatar.jpg',
    alt: 'Dr. Tiago B. Vazzata - Cirurgião-Dentista CRO/SC 9675 na Clínica Tiago Vazzata em Passo de Torres/SC',
    actionAlt:
      'Dr. Tiago B. Vazzata realizando atendimento clínico odontológico com atenção individualizada',
    highlights: [
      'Responsável Técnico (CRO/SC 9675)',
      'Reabilitação Oral e Implantes',
      'Planejamento estético com naturalidade',
      'Escuta atenta e atendimento humanizado',
    ],
  },
  {
    id: 'dra-franciele',
    name: 'Dra. Franciele Ribas',
    role: 'Cirurgiã-Dentista • Prótese e Implantodontia',
    credentials: 'CRO/SC 25395 • CRO/RS 33375',
    quote:
      'Atendo com perfeccionismo e sem pressa. Porque antes de tudo, eu vejo a pessoa, seus medos e sua história.',
    bio: 'Com 20 anos de experiência em Prótese Dentária e graduanda em Implantodontia, a Dra. Franciele Ribas une precisão técnica e cuidado acolhedor para devolver conforto mastigatório sem dor e sem pressa.',
    photo: '/images/dra-franciele-atendimento.jpg',
    actionPhoto: '/images/dra-franciele-cuidado.jpg',
    avatar: '/images/dra-franciele-avatar.jpg',
    alt: 'Dra. Franciele Ribas - 20 anos em Prótese Dentária e graduanda em Implantodontia - CRO/SC 25395 e CRO/RS 33375',
    actionAlt:
      'Dra. Franciele Ribas em atendimento humanizado na Clínica Tiago Vazzata',
    highlights: [
      '20 anos de experiência em Prótese Dentária',
      'Graduanda em Implantodontia',
      'Registro CRO/SC 25395 e CRO/RS 33375',
      'Atendimento sem pressa e livre de traumas',
    ],
  },
]

export const QUICK_LINKS = [
  {
    title: 'Agende sua Avaliação pelo WhatsApp',
    description: 'Atendimento exclusivo na Clínica Tiago Vazzata',
    url: WHATSAPP_LINKS.general,
    icon: 'MessageCircle',
    highlight: true,
    badge: 'Mais Rápido',
  },
  {
    title: 'Implantes & Reabilitação Oral',
    description: 'Recupere segurança para sorrir e mastigar sem dor',
    url: WHATSAPP_LINKS.implants,
    icon: 'ShieldCheck',
    highlight: false,
    badge: 'Especialidade',
  },
  {
    title: 'Próteses Sem Machucar a Gengiva',
    description: '20 anos de experiência em próteses de alta adaptação',
    url: WHATSAPP_LINKS.prosthesis,
    icon: 'AlertCircle',
    highlight: false,
    badge: 'Conforto',
  },
  {
    title: 'Facetas de Porcelana Naturais',
    description: 'Naturalidade é o segredo de um sorriso sofisticado',
    url: WHATSAPP_LINKS.veneers,
    icon: 'Sparkles',
    highlight: false,
    badge: 'Estética',
  },
  {
    title: 'Como Chegar no Consultório',
    description: 'Rua Guilherme Rodrigues da Silva, 362 - Passo de Torres/SC',
    url: SITE_METADATA.googleMapsUrl,
    icon: 'MapPin',
    highlight: false,
    badge: 'Google Maps',
  },
  {
    title: 'Acompanhe no Instagram',
    description: 'Orientações clínicas e bastidores da equipe',
    url: SITE_METADATA.instagram,
    icon: 'Instagram',
    highlight: false,
    badge: '@clinicadr.tiagovazzata',
  },
]

export const PROCEDURES = [
  {
    id: 'implantes',
    name: 'Implantes Dentários',
    subtitle: 'Fixação Segura & Mastigação Firme',
    description:
      'Substituição definitiva de raízes dentárias perdidas com planejamento preciso, devolvendo estabilidade ao mastigar, fala natural e preservação da estrutura óssea.',
    benefits: [
      'Anestesia eficaz e conforto clínico',
      'Devolve força total de mastigação',
      'Evita movimentação dos dentes vizinhos',
      'Solução unitária ou para sorriso completo',
    ],
    featured: true,
  },
  {
    id: 'proteses',
    name: 'Próteses Dentárias',
    subtitle: '20 Anos de Experiência na Equipe',
    description:
      'Próteses fixas, protocolos sobre implantes e próteses removíveis planejadas milimetricamente para eliminar atritos, feridas na gengiva e insegurança ao falar.',
    benefits: [
      'Ajuste anatômico que não machuca',
      'Acabamento natural em cor e formato',
      'Estabilidade para comer e sorrir',
      'Acompanhamento de adaptação pós-entrega',
    ],
    featured: true,
  },
  {
    id: 'facetas',
    name: 'Facetas de Porcelana',
    subtitle: 'Naturalidade e Sorriso Sofisticado',
    description:
      'Lentes e facetas cerâmicas planejadas respeitando os traços do seu rosto, textura dentária e harmonia labial, fugindo do artificial e valorizando sua identidade.',
    benefits: [
      'Estética refinada e translúcida',
      'Estabilidade de cor a longo prazo',
      'Planejamento digital personalizado',
      'Preservação máxima da estrutura dental',
    ],
    featured: true,
  },
  {
    id: 'reabilitacao',
    name: 'Reabilitação Oral Completa',
    subtitle: 'Função, Postura e Autoestima',
    description:
      'Abordagem integrada para pacientes com desgastes severos, múltiplas perdas dentárias ou alterações na mordida, restaurando saúde, conforto articular e confiança.',
    benefits: [
      'Visão multidisciplinar do sorriso',
      'Restabelecimento da dimensão vertical',
      'Etapas claras e atendimento sem pressa',
      'Melhora direta na qualidade de vida',
    ],
    featured: false,
  },
  {
    id: 'periodontia',
    name: 'Saúde Gengival e Profilaxia',
    subtitle: 'Prevenção ao Sangramento Gengival',
    description:
      'Avaliação cuidadosa de sinais como sangramento na escovação, inflamação gengival e acúmulo de tártaro, protegendo os tecidos de suporte dos dentes e implantes.',
    benefits: [
      'Diagnóstico precoce de gengivite',
      'Remoção ultrassônica indolor de tártaro',
      'Base saudável para qualquer prótese',
      'Plano periódico de manutenção',
    ],
    featured: false,
  },
  {
    id: 'infantil',
    name: 'Avaliação Infantil Precoce',
    subtitle: 'Acompanhamento Sem Traumas',
    description:
      'Avaliação preventiva para crianças desde os primeiros anos: acompanhar o desenvolvimento não significa usar aparelho de imediato, mas garantir crescimento saudável.',
    benefits: [
      'Ambiente acolhedor e paciente',
      'Monitoramento da troca dentária',
      'Orientação prática para pais',
      'Prevenção de problemas ortodônticos futuros',
    ],
    featured: false,
  },
]

export const COMPARATIVE_TABLE = {
  columns: [
    'Tratamento',
    'Indicação Clínica',
    'Objetivo Principal',
    'Diferencial na Clínica',
    'Manutenção Recomendada',
  ],
  rows: [
    {
      procedimento: 'Implantes Dentários',
      indicacao: 'Ausência de um, vários ou todos os dentes',
      duracao: 'Substituir raiz e coroa com fixação óssea',
      tecnica: 'Planejamento individualizado e cirurgia confortável',
      frequencia: 'Revisão clínica a cada 6 meses',
    },
    {
      procedimento: 'Prótese Fixa / Protocolo',
      indicacao: 'Quem busca abandonar a dentadura móvel',
      duracao: 'Fixar o sorriso inteiro sobre implantes',
      tecnica: 'Conduzido com 20 anos de experiência em prótese',
      frequencia: 'Higienização e controle semestral',
    },
    {
      procedimento: 'Prótese Removível Anatômica',
      indicacao: 'Reabilitação funcional sem cirurgia imediata',
      duracao: 'Adaptar sem machucar gengiva ou mucosa',
      tecnica: 'Moldagem precisa e ajustes sem pressa',
      frequencia: 'Revisão e reembasamento anual',
    },
    {
      procedimento: 'Facetas de Porcelana',
      indicacao: 'Dentes manchados, desgastados ou com espaços',
      duracao: 'Harmonia estética com aspecto natural',
      tecnica: 'Cerâmica translúcida respeitando o rosto',
      frequencia: 'Profilaxia e polimento semestral',
    },
    {
      procedimento: 'Saúde Gengival / Profilaxia',
      indicacao: 'Sangramento ao escovar, tártaro ou prevenção',
      duracao: 'Eliminar inflamação e preservar suporte ósseo',
      tecnica: 'Raspagem delicada e instrução de higiene',
      frequencia: 'A cada 6 meses',
    },
  ],
}

export const SMILE_ALERTS: SmileAlertOption[] = [
  {
    id: 'protese-machucando',
    title: 'Minha prótese móvel machuca ou solta ao mastigar',
    subtitle: 'Desconforto constante na gengiva não é normal',
    recommendation:
      'Uma prótese bem planejada não deve ferir sua boca nem limitar sua alimentação. Podemos ajustar, reabilitar com uma nova prótese anatômica ou avaliar a fixação segura sobre implantes.',
    specialist: 'Avaliação com Dra. Franciele Ribas (20 anos em Prótese) & Dr. Tiago Vazzata',
    whatsappUrl: WHATSAPP_LINKS.prosthesis,
  },
  {
    id: 'perda-dentes',
    title: 'Perdi um ou mais dentes e tenho receio de fazer implante',
    subtitle: 'Medo de dor ou dúvida sobre quantos implantes são necessários',
    recommendation:
      'Com planejamento cuidadoso e anestesia moderna, o procedimento de implante é tranquilo e muito mais simples do que muitos imaginam. Nem sempre é preciso um implante para cada dente perdido.',
    specialist: 'Planejamento em Implantodontia com Dr. Tiago B. Vazzata (CRO/SC 9675)',
    whatsappUrl: WHATSAPP_LINKS.implants,
  },
  {
    id: 'sangramento-gengiva',
    title: 'Minha gengiva sangra toda vez que escovo os dentes',
    subtitle: 'Sinal de alerta para inflamação gengival',
    recommendation:
      'Sangramento frequente nunca deve ser ignorado: ele indica inflamação ativa na gengiva que, sem cuidado, pode comprometer o suporte ósseo dos dentes. O tratamento precoce é rápido e indolor.',
    specialist: 'Cuidado Periodontal Preventivo • Clínica Tiago Vazzata',
    whatsappUrl: WHATSAPP_LINKS.urgency,
  },
  {
    id: 'facetas-naturais',
    title: 'Quero transformar meu sorriso com naturalidade',
    subtitle: 'Busca por facetas de porcelana sem aspecto artificial',
    recommendation:
      'Naturalidade é o segredo de um sorriso sofisticado. Avaliamos o formato facial, a textura dentária e o tom ideal antes de propor facetas de porcelana ou reabilitação estética.',
    specialist: 'Estética & Reabilitação Oral com Dr. Tiago B. Vazzata',
    whatsappUrl: WHATSAPP_LINKS.veneers,
  },
  {
    id: 'avaliacao-infantil',
    title: 'Quero avaliar os dentes do meu filho(a) preventivamente',
    subtitle: 'Avaliação precoce não significa uso imediato de aparelho',
    recommendation:
      'Acompanhar cedo permite guiar o crescimento ósseo e a erupção dos dentes permanentes com tranquilidade, evitando tratamentos complexos no futuro.',
    specialist: 'Avaliação Preventiva Familiar • Passo de Torres/SC',
    whatsappUrl: WHATSAPP_LINKS.general,
  },
]

export const REHAB_STEPS = [
  {
    step: 1,
    title: 'Escuta Acolhedora e Sem Pressa',
    description:
      'Ouvimos sua história, seus receios e expectativas antes de olhar qualquer exame, respeitando seu tempo e suas prioridades.',
  },
  {
    step: 2,
    title: 'Diagnóstico Clínico Completo',
    description:
      'Avaliamos dentes, gengiva, mordida e suporte ósseo para apresentar um plano claro de implantes, próteses ou estética.',
  },
  {
    step: 3,
    title: 'Base Saudável Sem Sangramento',
    description:
      'Tratamos qualquer inflamação gengival ou desconforto prévio antes da etapa reabilitadora, garantindo longevidade ao resultado.',
  },
  {
    step: 4,
    title: 'Execução Precisa e Natural',
    description:
      'Aplicamos materiais de alta qualidade para que próteses e facetas tenham adaptação confortável e aparência genuinamente natural.',
  },
  {
    step: 5,
    title: 'Acompanhamento Contínuo',
    description:
      'Após devolver seu sorriso e confiança, seguimos com revisões periódicas para preservar cada detalhe por muitos anos.',
  },
]

export const FAQS = [
  {
    question: 'Fazer implante dentário dói?',
    answer:
      'Não. Durante o procedimento utilizamos anestesia local eficaz e técnicas minimamente invasivas para que você não sinta dor. O pós-operatório costuma ser muito bem controlado com medicação simples e orientações detalhadas da nossa equipe.',
  },
  {
    question: 'Usar prótese dentária que machuca a gengiva todos os dias é normal?',
    answer:
      'De forma alguma! Prótese móvel soltando ou ferindo a gengiva ao mastigar é sinal de desadaptação. Na Clínica Tiago Vazzata avaliamos desde ajustes anatômicos e novas próteses até a estabilização fixa sobre implantes.',
  },
  {
    question: 'Quantos implantes eu preciso para recuperar meu sorriso completo?',
    answer:
      'Não é necessário um implante para cada dente perdido. Na maioria dos casos de reabilitação total (Protocolo), de 4 a 6 implantes estrategicamente posicionados sustentam toda a arcada fixa com segurança. O número exato é definido após exame clínico e de imagem.',
  },
  {
    question: 'Minha gengiva sangra toda vez que escovo os dentes. Isso é grave?',
    answer:
      'O sangramento recorrente é um sinal de alerta clássico de gengivite ou periodontite inicial. Quanto antes você realizar uma avaliação e limpeza profissional, mais simples é interromper a inflamação e proteger os ossos que sustentam os dentes.',
  },
  {
    question: 'Como garantir que as facetas de porcelana fiquem naturais?',
    answer:
      'Naturalidade é o segredo de um sorriso sofisticado. Planejamos cada faceta respeitando suas proporções faciais, translucidez de esmalte e harmonia do sorriso, evitando formatos padronizados ou tons artificiais.',
  },
  {
    question: 'Onde fica a Clínica Tiago Vazzata e atendem pacientes de Torres/RS?',
    answer:
      'Estamos na Rua Guilherme Rodrigues da Silva, 362 - Centro, em Passo de Torres/SC, a poucos minutos da divisa com Torres/RS. Recebemos diariamente pacientes de Passo de Torres, Torres e de toda a região com atenção exclusiva.',
  },
]

export const ARTICLES: Article[] = [
  {
    slug: 'implante-dentario-doi-mitos-e-verdades',
    title: 'Implante Dentário Dói? Verdades | Dr. Tiago Vazzata SC', // 54 chars (50-60)
    description:
      'Descubra se fazer implante dentário dói, como funciona a recuperação e recupere a segurança ao mastigar na Clínica Tiago Vazzata em Passo de Torres/SC.', // 151 chars (120-160)
    category: 'Implantodontia',
    readingTime: '4 min de leitura',
    datePublished: '2026-04-10T09:00:00-03:00',
    dateModified: '2026-11-26T16:00:00-03:00',
    excerpt:
      'O medo da dor é o que mais adia a recuperação de um sorriso completo. Entenda como a implantodontia moderna torna o procedimento seguro e confortável.',
    keyTakeaways: [
      'A cirurgia é realizada sob anestesia local eficaz, sem dor durante o atendimento.',
      'Não é preciso um implante para cada dente ausente em reabilitações totais.',
      'Adiar a reposição de dentes perdidos acelera a reabsorção óssea e altera a mastigação.',
    ],
    content: [
      'Uma das perguntas que mais ouvimos na Clínica Tiago Vazzata, em Passo de Torres/SC, é: "Doutor, fazer implante dentário vai doer?". É completamente natural sentir receio antes de um procedimento cirúrgico, especialmente quando se trata da boca.',
      'A boa notícia é que, com os protocolos atuais de anestesia local e planejamento prévio detalhado, a instalação do implante é um procedimento calmo, previsível e livre de dor durante a execução. Muitos pacientes relatam que o pós-operatório é mais tranquilo do que o de uma extração dentária comum.',
      'Além disso, quem perdeu vários dentes costuma acreditar que precisará de dezenas de pinos. Na prática da Reabilitação Oral, próteses fixas completas podem ser ancoradas em poucos implantes estrategicamente posicionados, reduzindo o tempo cirúrgico e otimizando o investimento.',
      'Mais do que estética, recuperar os dentes com implantes devolve a força mastigatória, melhora a postura facial e restaura a confiança para falar e sorrir em público. Agende uma avaliação com o Dr. Tiago B. Vazzata (CRO/SC 9675) e tire todas as suas dúvidas sem pressa.',
    ],
  },
  {
    slug: 'protese-dentaria-machucando-gengiva-solucoes',
    title: 'Prótese Que Machuca a Gengiva: Soluções | Tiago Vazzata', // 55 chars (50-60)
    description:
      'Usar prótese móvel que machuca ao mastigar não é normal. Conheça soluções em próteses e reabilitação oral na Clínica Tiago Vazzata em Passo de Torres/SC.', // 153 chars (120-160)
    category: 'Próteses Dentárias',
    readingTime: '4 min de leitura',
    datePublished: '2026-05-12T10:00:00-03:00',
    dateModified: '2026-11-26T16:00:00-03:00',
    excerpt:
      'Acostumar-se com aftas, atrito e insegurança ao mastigar não faz parte de usar prótese. Veja como nossa equipe com 20 anos de experiência devolve o conforto.',
    keyTakeaways: [
      'Prótese que machuca ou solta indica desadaptação clínica ou desgaste ósseo.',
      'Pequenos ajustes ou uma nova moldagem anatômica devolvem estabilidade imediata.',
      'Próteses fixas sobre implantes eliminam definitivamente o movimento da dentadura.',
    ],
    content: [
      'Muitos pacientes convivem por anos com o incômodo diário de uma prótese móvel que balança, junta alimentos ou machuca a gengiva em cada refeição. O primeiro ponto que reforçamos em consulta é claro: sentir dor todos os dias não é normal.',
      'Com o passar do tempo, o osso da arcada sofre remodelação natural, fazendo com que próteses antigas percam a retenção original. Forçar o uso de uma peça desadaptada gera lesões recorrentes na mucosa e prejudica a digestão pela mastigação incompleta.',
      'Na Clínica Tiago Vazzata, a Dra. Franciele Ribas (CRO/SC 25395 • CRO/RS 33375), com 20 anos de atuação em Prótese Dentária, trabalha em conjunto com o Dr. Tiago B. Vazzata para avaliar a causa exata do atrito e propor a melhor solução para o seu momento.',
      'Seja confeccionando uma nova prótese removível de alta precisão anatômica ou planejando uma prótese fixa sobre implantes, nosso objetivo é que você volte a se alimentar com prazer e sorrir sem medo.',
    ],
  },
  {
    slug: 'facetas-de-porcelana-naturalidade-reabilitacao',
    title: 'Facetas de Porcelana Com Naturalidade | Dr Tiago Vazzata', // 56 chars (50-60)
    description:
      'Saiba o que avaliar antes de colocar facetas de porcelana para conquistar um sorriso natural e sofisticado na Clínica Tiago Vazzata em Passo de Torres/SC.', // 154 chars (120-160)
    category: 'Estética & Reabilitação',
    readingTime: '3 min de leitura',
    datePublished: '2026-06-18T11:00:00-03:00',
    dateModified: '2026-11-26T16:00:00-03:00',
    excerpt:
      'Naturalidade é o segredo de um sorriso sofisticado. Entenda o que você precisa considerar antes de optar pelas facetas de porcelana.',
    keyTakeaways: [
      'A saúde da gengiva e o alinhamento da mordida vêm sempre antes da estética.',
      'Facetas bem planejadas preservam translucidez e textura próximas ao esmalte natural.',
      'Cada sorriso é único: o formato deve harmonizar com o rosto e a personalidade do paciente.',
    ],
    content: [
      'Quem pensa em colocar facetas de porcelana muitas vezes se preocupa em evitar aquele aspecto artificial, excessivamente branco ou padronizado. Na odontologia estética contemporânea, a verdadeira sofisticação está na naturalidade.',
      'Antes de iniciar qualquer planejamento com facetas, avaliamos minuciosamente a saúde gengival (verificando se há sangramento ou inflamação), a oclusão (como os dentes superiores e inferiores se tocam) e a integridade da estrutura dentária.',
      'A porcelana odontológica de alta qualidade permite reproduzir nuances sutis de cor, brilho e textura anatômica que se integram perfeitamente ao seu rosto, devolvendo confiança e rejuvenescendo a expressão sem perder sua autenticidade.',
      'Agende uma conversa personalizada na Rua Guilherme Rodrigues da Silva, 362, em Passo de Torres/SC, para descobrir o que a combinação de Reabilitação Oral e Estética pode fazer pelo seu sorriso.',
    ],
  },
]
