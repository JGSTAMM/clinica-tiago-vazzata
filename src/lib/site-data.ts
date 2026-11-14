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

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dra-daiane-medeiros.vercel.app'

export const SITE_METADATA = {
  title: 'Dra. Daiane Medeiros | Dentista Passo de Torres e Torres', // 56 chars (50-60 range)
  description: 'Consultório da Dra. Daiane Medeiros em Passo de Torres/SC e Torres/RS. Endodontia mecanizada, clareamento dental e clínica geral. Agende sua consulta!', // 151 chars (120-160 range)
  canonical: '/',
  name: 'Dra. Daiane Medeiros Torres',
  cro: 'CRO/SC 24960',
  clinicName: 'Consultório Odontológico Dra. Daiane Medeiros',
  phone: '+55 51 99778-6269',
  phoneRaw: '5551997786269',
  instagram: 'https://www.instagram.com/dra_daiane_medeiros',
  instagramHandle: '@dra_daiane_medeiros',
  googleMapsUrl: 'https://maps.app.goo.gl/mTcp9Z8oZKtXXEVD9?g_st=iw',
  address: {
    street: 'Rua Nereu Ramos, 179 - Sala 01',
    neighborhood: 'Centro',
    city: 'Passo de Torres',
    state: 'SC',
    postalCode: '88980-000',
    country: 'BR',
    fullFormatted: 'Rua Nereu Ramos, 179 - Sala 01 - Centro, Passo de Torres - SC, CEP 88980-000',
  },
  geo: {
    region: 'BR-SC',
    placename: 'Passo de Torres, Santa Catarina, Brasil',
    latitude: -29.3222468,
    longitude: -49.723874,
  },
  hours: 'Segunda a Sexta: 08:30 às 18:30 | Sábados com agendamento prévio',
  developer: {
    name: 'Pixirica Tecnologias',
    url: 'https://pixirica.com',
  },
}

export const LINKS_PAGE_METADATA = {
  title: 'Links e Agendamento | Dra. Daiane Medeiros Dentista SC', // 54 chars (50-60 range)
  description: 'Links rápidos da Dra. Daiane Medeiros (CRO-SC 24960): agende consulta via WhatsApp, veja a localização no Google Maps em Passo de Torres/SC e Torres/RS.', // 152 chars (120-160 range)
  canonical: '/links',
}

export const WHATSAPP_LINKS = {
  general: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dra.%20Daiane!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20no%20consult%C3%B3rio%20em%20Passo%20de%20Torres.&utm_source=site&utm_medium=landingpage&utm_content=btn_geral`,
  urgency: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dra.%20Daiane!%20Preciso%20de%20um%20atendimento%20de%20urg%C3%AAncia%20odontol%C3%B3gica%20por%20favor.&utm_source=site&utm_medium=landingpage&utm_content=btn_urgencia`,
  whitening: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dra.%20Daiane!%20Tenho%20interesse%20em%20saber%20mais%20sobre%20o%20Clareamento%20Dental.&utm_source=site&utm_medium=landingpage&utm_content=btn_clareamento`,
  rootCanal: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dra.%20Daiane!%20Gostaria%20de%20tirar%20d%C3%BAvidas%20e%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20Endodontia%20%28Tratamento%20de%20Canal%29.&utm_source=site&utm_medium=landingpage&utm_content=btn_canal`,
  routine: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dra.%20Daiane!%20Recebi%20o%20lembrete%20e%20quero%20agendar%20minha%20consulta%20de%20revis%C3%A3o%20anual.&utm_source=site&utm_medium=landingpage&utm_content=btn_revisao`,
}

export const QUICK_LINKS = [
  {
    title: 'Agende por aqui sua Avaliação',
    description: 'Atendimento humanizado pelo WhatsApp oficial',
    url: WHATSAPP_LINKS.general,
    icon: 'MessageCircle',
    highlight: true,
    badge: 'Mais Rápido',
  },
  {
    title: 'Urgências e Dor de Dente',
    description: 'Prioridade no atendimento para alívio imediato',
    url: WHATSAPP_LINKS.urgency,
    icon: 'AlertCircle',
    highlight: false,
    badge: 'Prioritário',
  },
  {
    title: 'Clareamento Dental Estético',
    description: 'Laser e caseiro supervisionado com segurança',
    url: WHATSAPP_LINKS.whitening,
    icon: 'Sparkles',
    highlight: false,
    badge: 'Estética',
  },
  {
    title: 'Endodontia Mecanizada (Canal)',
    description: 'Procedimento preciso, ágil e livre de dor',
    url: WHATSAPP_LINKS.rootCanal,
    icon: 'ShieldCheck',
    highlight: false,
    badge: 'Especialidade',
  },
  {
    title: 'Ver Localização no Google Maps',
    description: 'Rua Nereu Ramos, 179 - Sala 01, Centro',
    url: SITE_METADATA.googleMapsUrl,
    icon: 'MapPin',
    highlight: false,
    badge: 'Passo de Torres',
  },
  {
    title: 'Acompanhe no Instagram',
    description: 'Dicas diárias, bastidores e casos clínicos',
    url: SITE_METADATA.instagram,
    icon: 'Instagram',
    highlight: false,
    badge: '@dra_daiane_medeiros',
  },
]

export const PROCEDURES = [
  {
    id: 'endodontia',
    name: 'Endodontia Mecanizada',
    subtitle: 'Tratamento de Canal Digital',
    description: 'Tecnologia rotatória avançada que permite tratar canais radiculares em tempo reduzido, com anestesia precisa e recuperação confortável, salvando dentes naturais comprometidos.',
    benefits: ['Procedimento até 3x mais rápido', 'Sem dor durante o procedimento', 'Preservação do dente natural', 'Localizador apical digital'],
    featured: true,
  },
  {
    id: 'clareamento',
    name: 'Clareamento Dental',
    subtitle: 'Consultório & Caseiro Supervisionado',
    description: 'Devolva a cor natural e a luminosidade ao seu sorriso de forma segura. Protocolo com agentes dessensibilizantes de ponta que protegem o esmalte dos dentes.',
    benefits: ['Não enfraquece os dentes', 'Café permitido durante o processo', 'Gel de padrão internacional', 'Dentes visivelmente mais brancos'],
    featured: true,
  },
  {
    id: 'profilaxia',
    name: 'Profilaxia e Prevenção',
    subtitle: 'Limpeza Profunda Periódica',
    description: 'Remoção de cálculo (tártaro), placa bacteriana e manchas por ultrassom e polimento profilático. Essencial a cada 6 meses para proteger a saúde gengival.',
    benefits: ['Prevenção de gengivite e periodontite', 'Hálito fresco e limpo', 'Detecção precoce de cáries', 'Aplicação tópica de flúor'],
    featured: true,
  },
  {
    id: 'restauracoes',
    name: 'Restaurações Estéticas',
    subtitle: 'Resinas Compostas Nanoparticuladas',
    description: 'Reconstrução anatômica e estética de dentes com fraturas ou lesões cariosas, mimetizando as nuances naturais de cor e translucidez do sorriso.',
    benefits: ['Cor idêntica ao esmalte', 'Alta resistência mecânica', 'Acabamento e polimento de alto brilho', 'Sem uso de metais escuros'],
    featured: false,
  },
  {
    id: 'cirurgias',
    name: 'Cirurgias e Extrações',
    subtitle: 'Procedimentos Minimamente Invasivos',
    description: 'Remoção de dentes condenados, terceiros molares (sisos) e pequenas correções teciduais com rigorosa biossegurança e recuperação assistida.',
    benefits: ['Técnicas atraumáticas', 'Orientações pós-operatórias detalhadas', 'Biossegurança hospitalar', 'Acompanhamento pós-cirúrgico'],
    featured: false,
  },
  {
    id: 'odontopediatria',
    name: 'Odontopediatria e Família',
    subtitle: 'Cuidado Especial para os Pequenos',
    description: 'Atendimento calmo, lúdico e acolhedor para crianças e adolescentes. Criamos uma relação de afeto e segurança com o consultório odontológico.',
    benefits: ['Ambiente sem traumas', 'Prevenção desde a primeira infância', 'Orientação para pais', 'Abordagem humanizada'],
    featured: false,
  },
]

export const COMPARATIVE_TABLE = {
  columns: ['Procedimento', 'Indicação Principal', 'Duração Média', 'Técnica Empregada', 'Frequência Recomendada'],
  rows: [
    {
      procedimento: 'Profilaxia (Limpeza)',
      indicacao: 'Placa, manchas e prevenção',
      duracao: '30 a 45 min',
      tecnica: 'Ultrassom + Polimento coronário',
      frequencia: 'A cada 6 meses',
    },
    {
      procedimento: 'Clareamento Dental',
      indicacao: 'Escurecimento e amarelamento',
      duracao: '45 a 60 min',
      tecnica: 'Gel clareador com barreira gengival',
      frequencia: 'Conforme avaliação anual',
    },
    {
      procedimento: 'Endodontia Mecanizada',
      indicacao: 'Dor de dente aguda / cárie no canal',
      duracao: '60 a 90 min',
      tecnica: 'Instrumentos rotatórios mecanizados',
      frequencia: 'Definitiva no dente tratado',
    },
    {
      procedimento: 'Restauração Estética',
      indicacao: 'Cárie, trincas e fraturas',
      duracao: '40 a 60 min',
      tecnica: 'Resina composta fotoativada',
      frequencia: 'Revisão periódica anual',
    },
    {
      procedimento: 'Extração / Cirurgia',
      indicacao: 'Dentes inviáveis ou sisos',
      duracao: '45 a 75 min',
      tecnica: 'Cirurgia atraumática com sutura',
      frequencia: 'Conforme diagnóstico clínico',
    },
  ],
}

export const CHECKLIST_ESCOVACAO = [
  {
    step: 1,
    title: 'Escolha da Escova',
    description: 'Opte sempre por escovas com cerdas macias ou extramacias e cabeça pequena, garantindo a limpeza dos dentes do fundo sem machucar a gengiva.',
  },
  {
    step: 2,
    title: 'Tempo Adequado',
    description: 'Reserve pelo menos 2 minutos completos para a escovação (30 segundos para cada quadrante da boca). Nunca faça com pressa!',
  },
  {
    step: 3,
    title: 'Movimentos Certos',
    description: 'Faça movimentos circulares e suaves, posicionando as cerdas a 45 graus na linha da gengiva, varrendo suavemente para fora.',
  },
  {
    step: 4,
    title: 'Uso de Fio Dental',
    description: 'Passe o fio dental todos os dias antes ou após a escovação para higienizar entre os dentes, onde a escova física não consegue alcançar.',
  },
  {
    step: 5,
    title: 'Atenção à Língua',
    description: 'Escove a língua delicadamente do fundo para a ponta para eliminar a saburra lingual, mantendo o hálito limpo e prevenindo bactérias.',
  },
]

export const FAQS = [
  {
    question: 'Posso tomar café durante o clareamento dental?',
    answer: 'Sim! Estudos científicos odontológicos modernos comprovam que bebidas pigmentadas, como café, não alteram o resultado final do clareamento dental quando a técnica é supervisionada corretamente pela cirurgiã-dentista.',
  },
  {
    question: 'Qualquer pessoa pode fazer clareamento dental?',
    answer: 'Não. Gestantes, lactantes, crianças menores de 16 anos, pessoas em tratamento oncológico ou com lesões ativas de cárie e hipersensibilidade dentinária severa devem passar por uma avaliação individualizada antes de qualquer conduta.',
  },
  {
    question: 'O clareamento odontológico enfraquece os dentes?',
    answer: 'Não! O gel clareador profissional age exclusivamente quebrando as moléculas de pigmento retidas nos túbulos dentinários. Ele não remove matéria mineral e não enfraquece a estrutura do esmalte.',
  },
  {
    question: 'O tratamento de canal (Endodontia) dói?',
    answer: 'Com o avanço da endodontia mecanizada e os modernos anestésicos locais, o tratamento de canal é praticamente livre de dor. O objetivo do procedimento é justamente eliminar a dor aguda provocada pela inflamação ou infecção da polpa.',
  },
  {
    question: 'Qual a diferença entre clareamento caseiro e de consultório?',
    answer: 'No consultório, utilizamos um gel de maior concentração com aplicação direta e proteção gengival em sessões clínicas de cerca de 1 hora. No caseiro, o paciente utiliza moldeiras personalizadas com gel de menor concentração sob supervisão diária. Frequentemente combinamos as duas modalidades para alcançar o resultado mais brilhante e duradouro.',
  },
  {
    question: 'O consultório atende moradores de Torres/RS e Passo de Torres/SC?',
    answer: 'Sim! Nosso consultório está localizado no Centro de Passo de Torres (SC), na Rua Nereu Ramos, 179, a menos de 500 metros da ponte de ligação com Torres (RS), oferecendo estacionamento fácil e acesso imediato para as duas cidades irmãs.',
  },
]

export const ARTICLES: Article[] = [
  {
    slug: 'clareamento-dental-principais-duvidas',
    title: 'Clareamento Dental: Principais Dúvidas | Dra Daiane Medeiros', // 59 chars (50-60 range)
    description: 'Descubra se café mancha os dentes no clareamento, se enfraquece o esmalte e quem pode fazer o procedimento com a Dra. Daiane Medeiros em Passo de Torres/SC.', // 159 chars (120-160 range)
    category: 'Estética Dental',
    readingTime: '3 min de leitura',
    datePublished: '2026-02-15T09:00:00-03:00',
    dateModified: '2026-11-13T14:30:00-03:00',
    excerpt: 'Esclareça os maiores mitos sobre o clareamento dental: posso beber café? Enfraquece os dentes? Veja as respostas da Dra. Daiane Medeiros.',
    keyTakeaways: [
      'Alimentação como café e chás não compromete o resultado final do clareamento supervisionado.',
      'O esmalte dentário não perde resistência mecânica durante o tratamento.',
      'A sensibilidade é temporária e totalmente controlada com agentes dessensibilizantes modernos.',
    ],
    content: [
      'O clareamento dental é um dos tratamentos estéticos mais procurados no consultório odontológico. No entanto, muitas pessoas ainda hesitam por conta de mitos populares que circulam na internet.',
      'Uma das dúvidas mais frequentes é: "Posso tomar café durante o clareamento?". A resposta científica é sim! Estudos recentes na área de dentística restauradora demonstraram que o consumo de café não interfere no clareamento de forma permanente quando o tratamento é conduzido com protocolos clínicos modernos.',
      'Outro mito comum é de que o clareamento enfraquece os dentes. O gel de peróxido de carbamida ou peróxido de hidrogênio atua unicamente quebrando os pigmentos escuros em moléculas menores e incolores. Não há desgaste de esmalte.',
      'Para saber qual técnica é a ideal para você (clareamento em consultório, caseiro com moldeiras ou a associação de ambos), agende uma avaliação com a Dra. Daiane Medeiros em Passo de Torres/SC.',
    ],
  },
  {
    slug: 'tratamento-de-canal-sem-dor-passo-de-torres',
    title: 'Tratamento de Canal Sem Dor em Passo de Torres | Dra Daiane', // 59 chars (50-60 range)
    description: 'Entenda como a endodontia mecanizada trata o canal dentário sem dor, com rapidez e segurança no consultório da Dra. Daiane Medeiros Torres em Passo de Torres.', // 159 chars (120-160 range)
    category: 'Endodontia',
    readingTime: '4 min de leitura',
    datePublished: '2026-03-10T10:00:00-03:00',
    dateModified: '2026-11-13T14:30:00-03:00',
    excerpt: 'A endodontia mecanizada transformou o tratamento de canal em um procedimento rápido, preciso e sem dor. Conheça a tecnologia utilizada pela Dra. Daiane Medeiros.',
    keyTakeaways: [
      'Motores elétricos e limas rotatórias reduzem expressivamente o tempo na cadeira.',
      'O localizador apical digital confere precisão micrométrica ao comprimento do canal.',
      'O procedimento alivia a dor e evita a perda de dentes vitais.',
    ],
    content: [
      'A expressão "tratamento de canal" costumava assustar muitos pacientes no passado. No entanto, com a evolução da odontologia e a chegada da Endodontia Mecanizada, essa realidade mudou radicalmente.',
      'Em nosso consultório na Rua Nereu Ramos, 179, em Passo de Torres, utilizamos instrumentação rotatória e reciprocante acionada por motor digital de precisão. Isso significa que o canal é limpo e modelado com suavidade, eliminando a fadiga muscular e o desconforto.',
      'Associado ao localizador apical eletrônico, conseguimos identificar exatamente o término da raiz sem a necessidade de múltiplas radiografias repetidas, garantindo uma obturação hermética.',
      'Se você sente dor ao mastigar, sensibilidade prolongada ao quente e frio ou inchaço na gengiva, não espere a infecção avançar. O tratamento de canal precoce salva o seu dente natural.',
    ],
  },
  {
    slug: 'checklist-escovacao-perfeita-saude-bucal',
    title: 'Checklist da Escovação Perfeita | Dicas Dra Daiane Medeiros', // 59 chars (50-60 range)
    description: 'Aprenda os 5 passos da escovação ideal com a Dra. Daiane Medeiros: cerdas macias, movimentos corretos, fio dental e higiene bucal para toda a família.', // 153 chars (120-160 range)
    category: 'Prevenção & Higiene',
    readingTime: '3 min de leitura',
    datePublished: '2026-04-05T11:00:00-03:00',
    dateModified: '2026-11-13T14:30:00-03:00',
    excerpt: 'Cuidar do seu sorriso é um compromisso diário com seu bem-estar. Siga o checklist de 5 passos da Dra. Daiane para manter os dentes sempre brilhantes e saudáveis.',
    keyTakeaways: [
      'Cerdas macias evitam a retração gengival e o desgaste cervical dos dentes.',
      'Dois minutos é o tempo mínimo necessário para higienizar todas as faces dentárias.',
      'O fio dental diário é indispensável para remover a placa entre os dentes.',
    ],
    content: [
      'Seu sorriso reflete seu bem-estar, e o maior compromisso com a sua saúde começa diante do espelho do banheiro todos os dias.',
      'Muitos pacientes acreditam que escovas de cerdas duras limpam melhor, mas isso é um erro grave. Cerdas duras podem causar retração da gengiva e expor a raiz do dente, provocando sensibilidade aguda. A recomendação da Dra. Daiane é optar sempre por cerdas macias e cabeça anatômica.',
      'Outro ponto essencial é não aplicar força excessiva: a placa bacteriana é mole e sai com movimentos circulares e suaves, sem precisar esfregar o dente como se fosse uma panela.',
      'Finalize sempre com o uso de fio dental entre todos os dentes e uma escovação suave da língua. E lembre-se: a visita preventiva ao consultório a cada 6 meses é o segredo para nunca ser surpreendido por dores ou tratamentos complexos!',
    ],
  },
]
