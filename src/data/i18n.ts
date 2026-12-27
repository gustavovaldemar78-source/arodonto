export type Lang = 'pt' | 'en';
export type ThemeMode = 'light' | 'dark';

export const TRANSLATIONS = {
  pt: {
    brandSubtitle: 'CONSULTÓRIO ODONTOLÓGICO',
    tagline: 'Tratamento • Estética • Emergência',
    hoursShort: 'Seg - Sex: 09:00 - 19:00 | Sáb: 09:00 - 14:00',
    phoneCopied: 'Telefone copiado!',
    copyPhoneAria: 'Copiar telefone da AR Odontologia',
    whatsappBtn: 'Chamar no WhatsApp',
    nav: {
      home: 'Home',
      'quem-somos': 'Quem Somos',
      servicos: 'Serviços',
      equipe: 'Equipe',
      planos: 'Planos Credenciados',
      planosShort: 'Planos',
      contato: 'Contato',
    },
    hero: {
      titleLine1: 'Seu Sorriso Em',
      titleLine2: 'Primeiro Lugar',
      desc: 'AR Odontologia é um consultório odontológico que visa o melhor atendimento para os seus pacientes, contando com uma estrutura moderna e profissionais capacitados.',
      proofLabel: 'Clientes sorrindo',
      proofSub: '7 anos de experiência • 18 convênios',
      emailLabel: 'Seu E-mail',
      emailPlaceholder: 'Digite seu e-mail',
      phoneLabel: 'Telefone / WhatsApp',
      serviceLabel: 'Selecionar Serviço',
      servicePlaceholder: 'Escolha o serviço',
      bookNow: 'Agendar Agora',
    },
    pillars: [
      {
        title: 'Tratamento Odontológico',
        description:
          'Clínico geral, endodontia, cirurgia oral e próteses com atendimento humanizado.',
      },
      {
        title: 'Estética Dental',
        description:
          'Cuidados estéticos odontológicos para valorizar a harmonia e naturalidade do sorriso.',
      },
      {
        title: 'Cuidados Emergenciais',
        description:
          'Atendimento ágil e seguro para situações de emergência odontológica em Curitiba.',
      },
      {
        title: '18 Planos Credenciados',
        description:
          'Ampla cobertura de convênios odontológicos para facilitar o cuidado da sua família.',
      },
    ],
    services: {
      pill: 'Especialidades',
      titlePrefix: 'Nossos',
      titleAccent: 'Serviços',
      subtitle:
        'Soluções completas em odontologia preventiva, restauradora, cirúrgica, estética e atendimento de emergência.',
      scheduleCta: 'Agendar avaliação',
      items: [
        {
          name: 'Clínico Geral',
          tag: 'Prevenção',
          description:
            'Consultas de rotina, prevenção, limpezas e diagnóstico completo para manter sua saúde bucal em dia.',
        },
        {
          name: 'Endodontia',
          tag: 'Canal',
          description:
            'Tratamento de canal conduzido com precisão e conforto para preservar a estrutura natural do dente.',
        },
        {
          name: 'Cirurgia Oral',
          tag: 'Biossegurança',
          description:
            'Procedimentos cirúrgicos realizados com planejamento, rigorosa biossegurança e acompanhamento próximo.',
        },
        {
          name: 'Próteses Odontológicas',
          tag: 'Reabilitação',
          description:
            'Reabilitação oral com próteses planejadas para devolver função mastigatória, conforto e estética.',
        },
        {
          name: 'Emergência',
          tag: 'Urgência',
          description:
            'Suporte rápido em casos de dor aguda, fraturas ou imprevistos odontológicos durante o horário de atendimento.',
        },
        {
          name: 'Estética Odontológica',
          tag: 'Harmonia',
          description:
            'Tratamentos estéticos personalizados para deixar o seu sorriso mais harmônico, saudável e confiante.',
        },
      ],
    },
    about: {
      pill: 'Quem Somos',
      titleLine1: 'Estrutura Moderna',
      titleLine2: 'E Atendimento Humanizado',
      text: 'AR Odontologia é um consultório odontológico que visa o melhor atendimento para os seus pacientes, contando com uma estrutura moderna e profissionais capacitados.',
      checks: [
        '7 Anos de Experiência',
        'Profissionais Capacitados',
        '18 Convênios Credenciados',
        'Estrutura Moderna',
      ],
      ctaTeam: 'Conhecer Equipe',
      ctaServices: 'Nossos Serviços',
      structurePill: 'Estrutura',
      structureSub:
        'Conheça os ambientes do nosso consultório em Curitiba — clique em qualquer foto para ampliar.',
      illustrative: 'Ilustrativa',
      structureItems: [
        {
          title: 'Recepção e Sala de Espera',
          caption: 'Ambiente acolhedor na Av. Da República, Sala 32 — Parolin, Curitiba.',
        },
        {
          title: 'Consultório Odontológico',
          caption: 'Sala equipada com cadeira ergonômica, refletor e iluminação clínica dedicada.',
        },
        {
          title: 'Biossegurança e Esterilização',
          caption:
            'Instrumental estéril e protocolos rigorosos de higienização para cada paciente.',
        },
      ],
    },
    team: {
      pill: 'Equipe',
      titlePrefix: 'Nossos',
      titleAccent: 'Dentistas',
      subtitle:
        'Nossa equipe conta com 5 membros dedicados ao seu atendimento. Conheça os cirurgiões-dentistas responsáveis pelas consultas:',
      specialties: [
        ['Clínico Geral', 'Odontologia Hospitalar'],
        ['Endodontia'],
        ['Implantodontia'],
      ],
    },
    why: {
      pill: 'Por Que Nos Escolher',
      titleLine1: 'Seu Parceiro De',
      titleLine2: 'Saúde Bucal',
      desc: 'No bairro Parolin, em Curitiba, unimos estrutura moderna, equipe capacitada e amplo credenciamento em planos odontológicos para tornar cada consulta mais simples e tranquila.',
      metric1Label: 'Especialidades Atendidas',
      metric1Val: '6 áreas',
      metric2Label: 'Cobertura de Convênios',
      metric2Val: '18 planos',
      openNow: 'Aberto agora',
      closedNow: 'Fechado agora',
      closedToday: 'Fechado hoje',
      cardTitle: 'Agende Sua Consulta',
      cardDesc: 'Dê o primeiro passo para um sorriso mais saudável. Horários de atendimento:',
      hours: [
        { day: 'Segunda – Sexta', time: '09:00 – 19:00' },
        { day: 'Sábado', time: '09:00 – 14:00' },
        { day: 'Domingo', time: 'Fechado' },
      ],
    },
    stats: [
      'Anos de experiência',
      'Clientes sorrindo',
      'Convênios',
      'Membros da equipe',
    ],
    banner: {
      headline: '7 anos cuidando de sorrisos em Curitiba com atenção em cada detalhe.',
      sub: '967 clientes sorrindo • 18 convênios credenciados',
    },
    plans: {
      pill: 'Convênios',
      titlePrefix: 'Planos',
      titleAccent: 'Credenciados',
      subtitle:
        'Atendemos 18 planos odontológicos credenciados. Use o filtro ou busque pelo nome do seu convênio abaixo:',
      tabs: {
        todos: 'Todos',
        odontoprev: 'Grupo OdontoPrev',
        nacionais: 'Outros Convênios',
      },
      searchPlaceholder: 'Buscar convênio...',
      emptyPrefix: 'Nenhum convênio encontrado para',
      emptySuffix: 'para consultar cobertura.',
      emptyAction: 'Fale conosco no',
      notePrefix: 'Não encontrou seu plano?',
      noteLink: 'Consulte nossa recepção pelo WhatsApp →',
    },
    ctaBanner: {
      line1: 'Atendimento próximo,',
      line2: 'direto com nossa equipe.',
      whatsapp: 'Chamar no WhatsApp',
      quizTitle: 'Prefere agendar por escrito?',
      quizSub: 'Responda 4 perguntas, leva 1 minuto.',
    },
    quiz: {
      title: 'Pré-agendamento rápido',
      stepLabel: 'Pergunta',
      of: 'de',
      next: 'Continuar',
      back: 'Voltar',
      finish: 'Enviar no WhatsApp',
      q1: 'Qual serviço você procura?',
      q2: 'Como pretende realizar o atendimento?',
      q2Options: ['Convênio odontológico', 'Atendimento particular', 'Quero confirmar cobertura'],
      q2PlanPlaceholder: 'Qual é o seu plano? (opcional)',
      q3: 'Qual o melhor período para você?',
      q3Options: ['Manhã (09h – 12h)', 'Tarde (12h – 19h)', 'Sábado (09h – 14h)', 'Urgência / Hoje'],
      q4: 'Como podemos falar com você?',
      namePlaceholder: 'Seu nome',
      phonePlaceholder: 'Seu WhatsApp / Telefone',
      missingContact: 'Informe seu nome e telefone para enviar no WhatsApp.',
      sentToast: 'Pré-agendamento pronto no WhatsApp da AR Odontologia!',
    },
    contact: {
      pill: 'Contato e Localização',
      titlePrefix: 'Fale',
      titleAccent: 'Conosco',
      subtitle:
        'Estamos na Av. Da República, Sala 32, no bairro Parolin — Curitiba/PR. Envie uma mensagem ou trace sua rota no mapa.',
      addressLabel: 'Nosso Endereço',
      copyAddress: 'Copiar endereço',
      addressCopied: 'Endereço copiado para a área de transferência!',
      phoneLabel: 'Telefone & WhatsApp',
      hoursLabel: 'Horários',
      hoursLine1: 'Segunda – Sexta: 09:00 – 19:00',
      hoursLine2: 'Sábado: 09:00 – 14:00',
      nameLabel: 'Nome *',
      namePlaceholder: 'Seu nome completo',
      emailLabel: 'Email *',
      emailPlaceholder: 'voce@email.com',
      subjectLabel: 'Assunto',
      subjectPlaceholder: 'Ex.: Dúvida sobre convênio ou agendamento',
      sendBtn: 'Enviar',
      sendHint: 'Atendimento rápido pelo WhatsApp',
      openMaps: 'Abrir no Google Maps',
    },
    footer: {
      navHeading: 'Navegação',
      contactHeading: 'Contato',
      socialHeading: 'Redes Sociais',
      themeHeading: 'TEMA',
      langHeading: 'IDIOMA',
      light: 'Claro',
      dark: 'Escuro',
      backToTop: 'Voltar ao topo',
      copyright: '© 2026 AR Odontologia. Todos os direitos reservados.',
      fbToast: 'Configure o link oficial da página do Facebook da clínica.',
    },
    toasts: {
      bookingPhoneMissing: 'Informe seu WhatsApp ou telefone para agilizar o agendamento.',
      bookingOpening: 'Abrindo WhatsApp para agendar:',
      contactMissing: 'Preencha Nome e E-mail para enviar sua mensagem.',
      contactPrepared: 'Mensagem preparada no WhatsApp da AR Odontologia.',
    },
  },
  en: {
    brandSubtitle: 'DENTAL CLINIC',
    tagline: 'Treatment • Aesthetics • Emergency',
    hoursShort: 'Mon - Fri: 9:00 AM - 7:00 PM | Sat: 9:00 AM - 2:00 PM',
    phoneCopied: 'Phone copied!',
    copyPhoneAria: 'Copy AR Odontologia phone number',
    whatsappBtn: 'Chat on WhatsApp',
    nav: {
      home: 'Home',
      'quem-somos': 'About Us',
      servicos: 'Services',
      equipe: 'Team',
      planos: 'Dental Plans',
      planosShort: 'Plans',
      contato: 'Contact',
    },
    hero: {
      titleLine1: 'Your Smile Comes',
      titleLine2: 'First Always',
      desc: 'AR Odontologia is a dental clinic dedicated to providing the very best care for its patients, with modern facilities and qualified professionals.',
      proofLabel: 'Smiling patients',
      proofSub: '7 years of experience • 18 dental plans',
      emailLabel: 'Email Address',
      emailPlaceholder: 'Your email address',
      phoneLabel: 'Phone / WhatsApp',
      serviceLabel: 'Select Service',
      servicePlaceholder: 'Choose a service',
      bookNow: 'Book Now',
    },
    pillars: [
      {
        title: 'Dental Treatment',
        description:
          'General dentistry, endodontics, oral surgery, and prosthetics with caring attention.',
      },
      {
        title: 'Cosmetic Dentistry',
        description:
          'Aesthetic dental care designed to enhance harmony and natural smiles.',
      },
      {
        title: 'Emergency Care',
        description:
          'Quick, safe support for urgent dental situations in Curitiba.',
      },
      {
        title: '18 Dental Plans',
        description:
          'Broad acceptance of dental insurance plans to make family care easier.',
      },
    ],
    services: {
      pill: 'Specialties',
      titlePrefix: 'Our',
      titleAccent: 'Services',
      subtitle:
        'Complete solutions in preventive, restorative, surgical, cosmetic, and emergency dentistry.',
      scheduleCta: 'Book evaluation',
      items: [
        {
          name: 'General Dentistry',
          tag: 'Prevention',
          description:
            'Routine checkups, cleanings, and complete diagnosis to keep your oral health on track.',
        },
        {
          name: 'Endodontics',
          tag: 'Root Canal',
          description:
            'Precision root canal therapy focused on comfort and preserving your natural tooth.',
        },
        {
          name: 'Oral Surgery',
          tag: 'Biosafety',
          description:
            'Surgical procedures carried out with planning, strict sterilization, and close follow-up.',
        },
        {
          name: 'Dental Prosthetics',
          tag: 'Restoration',
          description:
            'Custom oral rehabilitation designed to restore chewing function, comfort, and aesthetics.',
        },
        {
          name: 'Emergency Care',
          tag: 'Urgent',
          description:
            'Prompt assistance for acute pain, fractures, or unexpected dental issues during business hours.',
        },
        {
          name: 'Cosmetic Dentistry',
          tag: 'Harmony',
          description:
            'Personalized aesthetic treatments for a more balanced, healthy, and confident smile.',
        },
      ],
    },
    about: {
      pill: 'About Us',
      titleLine1: 'Modern Facilities',
      titleLine2: 'And Caring Attention',
      text: 'AR Odontologia is a dental clinic dedicated to providing the very best care for its patients, with modern facilities and qualified professionals.',
      checks: [
        '7 Years of Experience',
        'Qualified Professionals',
        '18 Accepted Plans',
        'Modern Facilities',
      ],
      ctaTeam: 'Meet Our Team',
      ctaServices: 'Our Services',
      structurePill: 'Facilities',
      structureSub:
        'Explore our dental clinic spaces in Curitiba — click any photo to enlarge.',
      illustrative: 'Illustrative',
      structureItems: [
        {
          title: 'Reception & Waiting Area',
          caption: 'Welcoming space at Av. Da República, Suite 32 — Parolin, Curitiba.',
        },
        {
          title: 'Dental Treatment Room',
          caption: 'Equipped with ergonomic chair, overhead lamp, and dedicated clinical lighting.',
        },
        {
          title: 'Biosafety & Sterilization',
          caption: 'Sterile instruments and strict hygiene protocols for every patient.',
        },
      ],
    },
    team: {
      pill: 'Our Team',
      titlePrefix: 'Our',
      titleAccent: 'Dentists',
      subtitle:
        'Our clinic has 5 team members dedicated to your care. Meet the dentists leading your appointments:',
      specialties: [
        ['General Dentistry', 'Hospital Dentistry'],
        ['Endodontics'],
        ['Implantology'],
      ],
    },
    why: {
      pill: 'Why Choose Us',
      titleLine1: 'Your Trusted',
      titleLine2: 'Dental Partner',
      desc: 'In Parolin, Curitiba, we combine modern equipment, skilled professionals, and broad dental plan coverage to make every visit smooth and reassuring.',
      metric1Label: 'Dental Specialties',
      metric1Val: '6 areas',
      metric2Label: 'Plan Coverage',
      metric2Val: '18 plans',
      openNow: 'Open now',
      closedNow: 'Closed now',
      closedToday: 'Closed today',
      cardTitle: 'Book Your Appointment',
      cardDesc: 'Take the first step toward a healthier smile. Opening hours:',
      hours: [
        { day: 'Monday – Friday', time: '09:00 – 19:00' },
        { day: 'Saturday', time: '09:00 – 14:00' },
        { day: 'Sunday', time: 'Closed' },
      ],
    },
    stats: [
      'Years of experience',
      'Smiling patients',
      'Dental plans',
      'Team members',
    ],
    banner: {
      headline: '7 years caring for smiles in Curitiba with attention to every detail.',
      sub: '967 smiling patients • 18 accepted dental plans',
    },
    plans: {
      pill: 'Insurance',
      titlePrefix: 'Accepted',
      titleAccent: 'Dental Plans',
      subtitle:
        'We accept 18 dental plans. Filter by category or search for your insurance provider below:',
      tabs: {
        todos: 'All',
        odontoprev: 'OdontoPrev Group',
        nacionais: 'Other Plans',
      },
      searchPlaceholder: 'Search dental plan...',
      emptyPrefix: 'No plan found for',
      emptySuffix: 'to confirm coverage.',
      emptyAction: 'Message us on',
      notePrefix: "Don't see your plan?",
      noteLink: 'Ask our front desk on WhatsApp →',
    },
    ctaBanner: {
      line1: 'Responsive care,',
      line2: 'directly with our clinic team.',
      whatsapp: 'Chat on WhatsApp',
      quizTitle: 'Prefer to send a quick brief?',
      quizSub: 'Answer 4 questions, takes 1 minute.',
    },
    quiz: {
      title: 'Quick pre-booking',
      stepLabel: 'Question',
      of: 'of',
      next: 'Continue',
      back: 'Back',
      finish: 'Send on WhatsApp',
      q1: 'Which service are you looking for?',
      q2: 'How would you like to cover the visit?',
      q2Options: ['Dental insurance plan', 'Private visit', 'Confirm my plan coverage'],
      q2PlanPlaceholder: 'Which dental plan? (optional)',
      q3: 'What time works best for you?',
      q3Options: ['Morning (9 AM – 12 PM)', 'Afternoon (12 PM – 7 PM)', 'Saturday (9 AM – 2 PM)', 'Urgent / Today'],
      q4: 'How can we reach you?',
      namePlaceholder: 'Your name',
      phonePlaceholder: 'Your WhatsApp / Phone',
      missingContact: 'Please enter your name and phone number to send on WhatsApp.',
      sentToast: 'Pre-booking ready on AR Odontologia WhatsApp!',
    },
    contact: {
      pill: 'Contact & Location',
      titlePrefix: 'Contact',
      titleAccent: 'Us',
      subtitle:
        'Find us at Av. Da República, Suite 32, Parolin — Curitiba/PR. Send a message or get directions on the map.',
      addressLabel: 'Our Address',
      copyAddress: 'Copy address',
      addressCopied: 'Address copied to clipboard!',
      phoneLabel: 'Phone & WhatsApp',
      hoursLabel: 'Hours',
      hoursLine1: 'Monday – Friday: 09:00 – 19:00',
      hoursLine2: 'Saturday: 09:00 – 14:00',
      nameLabel: 'Name *',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email *',
      emailPlaceholder: 'you@email.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'E.g.: Dental plan or booking question',
      sendBtn: 'Send',
      sendHint: 'Fast reply via WhatsApp',
      openMaps: 'Open in Google Maps',
    },
    footer: {
      navHeading: 'Navigation',
      contactHeading: 'Contact',
      socialHeading: 'Social Media',
      themeHeading: 'THEME',
      langHeading: 'LANGUAGE',
      light: 'Light',
      dark: 'Dark',
      backToTop: 'Back to top',
      copyright: '© 2026 AR Odontologia. All rights reserved.',
      fbToast: 'Please configure the clinic’s official Facebook page URL.',
    },
    toasts: {
      bookingPhoneMissing: 'Please enter your WhatsApp or phone number to schedule faster.',
      bookingOpening: 'Opening WhatsApp to schedule:',
      contactMissing: 'Please fill in Name and Email to send your message.',
      contactPrepared: 'Message ready on AR Odontologia WhatsApp.',
    },
  },
} as const;
