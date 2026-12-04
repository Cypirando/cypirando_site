import type { Dictionary } from './types'

export const pt: Dictionary = {
  meta: {
    title: 'Fábio Cypriano — Desenvolvedor Full-Stack | React · TypeScript',
    description:
      'Desenvolvedor Full-Stack com quase 4 anos de experiência em React e TypeScript, construindo interfaces web e chatbots integrados com IA. Florianópolis, SC · aberto a trabalho remoto.',
    ogLocale: 'pt_BR',
  },
  a11y: {
    skipToContent: 'Pular para o conteúdo',
    mainNav: 'Navegação principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    language: 'Idioma',
    switchToDark: 'Ativar modo escuro',
    switchToLight: 'Ativar modo claro',
    opensInNewTab: '(abre em nova aba)',
  },
  nav: {
    about: 'Sobre',
    experience: 'Experiência',
    projects: 'Projetos',
    skills: 'Habilidades',
    education: 'Formação',
    contact: 'Contato',
  },
  hero: {
    greeting: 'Olá, eu sou',
    title: 'Desenvolvedor Full-Stack | React · TypeScript',
    pitch:
      'Construo interfaces web e chatbots integrados com IA, do front-end em React ao back-end em Node.js.',
    location: 'Florianópolis, SC · Aberto a trabalho remoto',
    downloadResume: 'Baixar currículo',
    contact: 'Contato',
    photoAlt: 'Foto de Fábio Cypriano',
  },
  about: {
    heading: 'Sobre',
    paragraphs: [
      'Desenvolvedor com quase 4 anos de experiência em React e TypeScript, construindo interfaces web e chatbots integrados com IA. Atuo do front-end ao back-end com Node.js, NestJS, PostgreSQL e MongoDB, incluindo comunicação em tempo real com Socket.io.',
      'Antes da tecnologia, passei mais de 10 anos na indústria como ferramenteiro e supervisor de usinagem. Trouxe de lá o cuidado com precisão, a disciplina de entrega e a experiência em liderar equipe.',
    ],
  },
  experience: {
    heading: 'Experiência',
    items: [
      {
        role: 'Desenvolvedor Full-Stack',
        company: 'Selbetti Tecnologia',
        period: 'out/2026 – atual',
        location: 'Remoto',
        bullets: [
          'Continuidade dos produtos de chatbot e atendimento da Botdesigner após a aquisição pela Selbetti',
          'Desenvolvimento de ponta a ponta de funcionalidades da plataforma de atendimento: API em NestJS e front-end em React/TypeScript',
          'Criação de dashboards que mostram os atendimentos por assunto e por resultado, e como eles se distribuem entre os times',
          'Integração com provedores oficiais da API do WhatsApp Business (360dialog e Gupshup) e outras automações de atendimento',
        ],
      },
      {
        role: 'Desenvolvedor Front-end',
        company: 'Botdesigner',
        period: 'jan/2023 – set/2026',
        location: 'Florianópolis, híbrido',
        bullets: [
          'Desenvolvimento de aplicações web e sites com React e TypeScript, com foco em interfaces interativas',
          'Construção de interfaces para plataforma de chatbots e atendimento com IA',
          'Comunicação em tempo real com Socket.io e integração com APIs REST, PostgreSQL e MongoDB',
          'Criei o editor de mensagens dos chatbots, onde os clientes escrevem textos formatados e personalizados automaticamente com os dados de cada contato (React + Draft.js)',
          'Participei do recurso que retoma automaticamente conversas paradas no WhatsApp, pra trazer de volta clientes que abandonaram o atendimento',
        ],
      },
      {
        role: 'Desenvolvedor Web Freelancer',
        company: 'Empresa própria',
        period: '2021 – atual',
        bullets: ['Sites e landing pages para pequenas empresas e profissionais autônomos'],
      },
      {
        role: 'Estagiário de Engenharia de Software',
        company: 'Católica de Santa Catarina',
        period: 'ago/2021 – mar/2022',
        location: 'Jaraguá do Sul',
        bullets: ['Desenvolvimento com arquitetura de microsserviços e C++'],
      },
    ],
  },
  projects: {
    heading: 'Projetos',
    intro: 'Alguns trabalhos que desenvolvi.',
    live: 'Ver site',
    code: 'GitHub',
    screenshotAlt: (title) => `Captura de tela de ${title}`,
  },
  skills: {
    heading: 'Habilidades',
    groups: [
      { name: 'Front-end', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      {
        name: 'Back-end',
        items: ['Node.js', 'NestJS', 'Socket.io', 'APIs REST', 'Microsserviços'],
      },
      { name: 'Bancos de dados', items: ['PostgreSQL', 'MongoDB'] },
      {
        name: 'IA e automação',
        items: ['Chatbots', 'Integração com IA', 'WhatsApp Business API'],
      },
      { name: 'Monitoramento e dados', items: ['Sentry', 'Microsoft Clarity', 'Metabase'] },
      { name: 'Ferramentas', items: ['Git', 'GitHub', 'GitLab', 'Linux', 'Vercel'] },
    ],
  },
  education: {
    heading: 'Formação e certificações',
    educationLabel: 'Formação',
    degree: {
      title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      school: 'Católica de Santa Catarina',
      detail: 'Concluído em jul/2025',
    },
    certificationsLabel: 'Certificações',
    certifications: [
      'NLW Unite — React.js (Rocketseat)',
      'NLW Pocket — JavaScript Full-stack (Rocketseat)',
      'IA para desenvolvedores',
    ],
    languagesLabel: 'Idiomas',
    languages: ['Português — nativo', 'Inglês — intermediário'],
  },
  contact: {
    heading: 'Contato',
    intro:
      'Tem um projeto ou uma vaga em mente? Me mande uma mensagem — costumo responder em até um dia.',
    email: 'E-mail',
    form: {
      heading: 'Enviar mensagem',
      name: 'Nome',
      email: 'E-mail',
      message: 'Mensagem',
      messageHint: 'Pelo menos 10 caracteres.',
      send: 'Enviar mensagem',
      sending: 'Enviando…',
      success: 'Obrigado! Sua mensagem foi enviada. Respondo em breve.',
      invalid:
        'Confira os campos: nome, um e-mail válido e uma mensagem com pelo menos 10 caracteres.',
      error:
        'Algo deu errado e a mensagem não foi enviada. Se preferir, me mande um e-mail direto.',
    },
  },
  footer: {
    builtWith: 'Feito com React 19',
  },
}
