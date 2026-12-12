import type {
  ExperienceEntry,
  Post,
  Project,
  ToolboxColumn
} from '@/types/content'

export type Locale = 'pt' | 'en'
export type NavigationKey = 'home' | 'experience' | 'projects' | 'blog'

export interface SiteMessages {
  meta: {
    description: string
  }
  navigation: Record<NavigationKey, string>
  accessibility: {
    mainNavigation: string
    languageSelector: string
    switchToLightTheme: string
    switchToDarkTheme: string
    profilePhoto: string
    homeLink: string
  }
  profile: {
    roleStart: string
    webSecurity: string
    roleConnector: string
    backendDevelopment: string
    availability: string
    resume: {
      label: string
      href: string
      fileName: string
    }
  }
  posts: {
    sectionTitle: string
    pageIntro: string
    homeIntro: string
    minutesRead: string
    viewAllPosts: string
    filterLabel: string
    filterAll: string
    emptyFilter: string
    inProgressLabel: string
    placeholderLabel: string
    backToBlog: string
    notFoundTitle: string
    notFoundText: string
    items: Post[]
  }
  article: {
    onThisPage: string
    minutesLeft: string
    finished: string
    end: string
    sections: string
  }
  footer: {
    title: string
    text: string
    resumeLabel: string
    rights: string
  }
  experience: {
    pageTitle: string
    pageIntro: string
    stackLabel: string
    achievementsLabel: string
    toolboxLabel: string
    entries: ExperienceEntry[]
    toolbox: ToolboxColumn[]
  }
  projects: {
    sectionTitle: string
    pageTitle: string
    pageIntro: string
    inProgressLabel: string
    problemLabel: string
    resultLabel: string
    sourceCode: string
    viewDemo: string
    backToProjects: string
    notFoundTitle: string
    notFoundText: string
    comingSoon: string
    viewAllProjects: string
    previousProjects: string
    nextProjects: string
    items: Project[]
  }
}

export const availableLocales: Locale[] = ['pt', 'en']

export const localeNames: Record<Locale, string> = {
  pt: 'Português',
  en: 'English'
}

export const localeCodes: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en-US'
}

export const navigationItems: { key: NavigationKey; path: string }[] = [
  { key: 'home', path: '/' },
  { key: 'experience', path: '/experiencia' },
  { key: 'projects', path: '/projetos' },
  { key: 'blog', path: '/blog' }
]

export const profileLinks = {
  linkedin: 'https://linkedin.com/in/ludmilla-abreu',
  github: 'https://github.com/abreulud'
}

export const messages: Record<Locale, SiteMessages> = {
  pt: {
    meta: {
      description:
        'Portfólio profissional de Ludmilla Abreu: desenvolvimento web, segurança cibernética e pesquisa.'
    },
    navigation: {
      home: 'home',
      experience: 'experiência',
      projects: 'projetos',
      blog: 'write-ups'
    },
    accessibility: {
      mainNavigation: 'Navegação principal',
      languageSelector: 'Selecionar idioma',
      switchToLightTheme: 'Mudar para o tema claro',
      switchToDarkTheme: 'Mudar para o tema escuro',
      profilePhoto: 'Foto de Ludmilla Abreu',
      homeLink: 'Início'
    },
    profile: {
      roleStart: 'Estudante de Ciência da Computação, focada em',
      webSecurity: 'cibersegurança',
      roleConnector: 'e',
      backendDevelopment: 'desenvolvimento back-end',
      availability: 'disponível para projetos e oportunidades',
      resume: {
        label: 'Baixar currículo',
        href: '/CV%20-%20Ludmilla%20Abreu%20%28Tecnologia%29.pdf',
        fileName: 'CV - Ludmilla Abreu (Tecnologia).pdf'
      }
    },
    posts: {
      sectionTitle: 'Write-ups e notas',
      pageIntro:
        'Aqui eu documento meus aprendizados.',
      minutesRead: 'min de leitura',
      viewAllPosts: 'ver todas as publicações',
      homeIntro:
        'Relatórios dos laboratórios e desafios de segurança que faço, com o raciocínio de cada etapa da investigação.',
      filterLabel: 'Filtrar por categoria',
      filterAll: 'todos',
      emptyFilter: 'Nada nessa categoria ainda.',
      inProgressLabel: 'em andamento',
      placeholderLabel: 'em breve',
      backToBlog: 'voltar aos write-ups',
      notFoundTitle: 'Publicação não encontrada',
      notFoundText: 'Esta publicação não existe ou ainda não possui uma página publicada.',
      items: [
        {
          slug: 'oceansec-osint',
          title: 'OceanSec: Atividade de Coleta de Informações (OSINT)',
          excerpt:
            'Uma análise OSINT de uma empresa fictícia de serviços de cibersegurança, com o mapeamento de documentos sensíveis, repositórios, ativos e sistemas internos da organização.',
          category: 'writeup',
          publishedAt: '2026-07',
          hasDetails: true
        },
        {
          slug: 'proxima-publicacao',
          title: 'Próxima publicação',
          excerpt: 'Este espaço será preenchido com um novo conteúdo em breve.',
          category: 'learning',
          placeholder: true
        }
      ]
    },
    article: {
      onThisPage: 'Nesta página',
      minutesLeft: 'min restantes',
      finished: 'leitura concluída',
      end: 'fim',
      sections: 'seções'
    },
    footer: {
      title: 'Contato',
      text: 'Para conversar sobre um projeto ou pesquisa, me chame no LinkedIn.',
      resumeLabel: 'Currículo',
      rights: 'Todos os direitos reservados.'
    },
    experience: {
      pageTitle: 'Experiência',
      pageIntro: 'Onde trabalhei e pesquisei. Abra cada posição para ver detalhes e stack.',
      stackLabel: 'stack',
      achievementsLabel: 'Conquistas',
      toolboxLabel: 'Tecnologias e ferramentas',
      entries: [
        {
          slug: 'security-researcher',
          period: 'dez 2025 – atual',
          duration: '8 meses',
          company: 'QuIIN',
          role: 'Pesquisadora IT em Criptografia Quântica',
          description:
            'Pesquisa em integração de sistemas CV-QKD com redes clássicas, adaptando protocolos TLS e PKI para o consumo de chaves criptográficas por hardware quântico. Desenvolvimento de um proxy para testar APIs REST via HTTPS com certificados digitais pós-quânticos, assim como a escrita de relatórios técnicos e documentação científica.',
          skills: ['Go', 'Linux', 'TLS', 'PKI', 'REST API', 'Shell Script', 'VirtualBox']
        },
        {
          slug: 'tecnologia-e-dados',
          period: 'dez 2024 – dez 2025',
          duration: '1 ano',
          company: 'Sicoob',
          role: 'Estagiária de Tecnologia',
          description:
            'Prestei suporte técnico a usuários internos em demandas de hardware, software, acessos e sistemas. Participei de projetos de migração de dados, automação de processos e documentação técnica.',
          skills: ['SQL Server', 'ASP.NET', 'JavaScript', 'AnyDesk', 'EDR CrowdStrike']
        },
        {
          slug: 'redes',
          period: 'abr 2024 – dez 2024',
          duration: '9 meses',
          company: 'Saltur',
          role: 'Estagiária de TI',
          description:
            'Atuei com suporte a hardware, software e redes, incluindo manutenção de switches e atendimento de chamados. Também auxiliei em sistemas internos e na implantação de uma aplicação governamental durante o Carnaval.',
          skills: ['GLPI', 'C#', 'HTML/CSS', 'Redes', 'Active Directory']
        },
        {
          slug: 'suporte-tecnico-unip',
          period: 'nov 2023 – abr 2024',
          duration: '6 meses',
          company: 'UNIP',
          role: 'Estagiária de TI',
          description:
            'Realizei manutenção e formatação de computadores, instalação de sistemas operacionais. Atualizações de documentos no sistema interno da universidade e cadastro biométrico de estudantes, assim como apoio nas rotinas administrativas.',
          skills: ['Hardware', 'Suporte Técnico', 'Administração']
        }
      ],
      toolbox: [
        { label: 'Desenvolvimento', items: ['Python', 'Go', 'JavaScript', 'SQL', 'REST API'] },
        { label: 'Redes e Segurança', items: ['TCP/IP · DNS', 'TLS/PKI', 'Wireshark', 'Nmap', 'Burp Suite', 'EDR/XDR'] },
        { label: 'Sistemas e Suporte', items: ['Linux', 'Windows', 'Docker', 'Grafana', 'Git/GitHub'] }
      ]
    },
    projects: {
      sectionTitle: 'Meus projetos',
      pageTitle: 'Minhas construções',
      pageIntro: 'Projetos da faculdade e pessoais, cada um com o problema que resolve.',
      inProgressLabel: 'em andamento',
      problemLabel: 'Problema',
      resultLabel: 'Resultado',
      sourceCode: 'Código-fonte',
      viewDemo: 'Ver demo',
      backToProjects: 'voltar aos projetos',
      notFoundTitle: 'Projeto não encontrado',
      notFoundText: 'Este projeto não existe ou ainda não possui uma página publicada.',
      comingSoon: 'Em breve',
      viewAllProjects: 'ver todos os projetos',
      previousProjects: 'Projetos anteriores',
      nextProjects: 'Próximos projetos',
      items: [
        {
          slug: 'proxy-tls-pos-quantico',
          index: '01',
          title: 'Proxy TLS pós‑quântico com autenticação mútua',
          summary:
            'Adaptei o Ghostunnel para usar ML-KEM e ML-DSA nas duas pontas e medi o custo contra RSA e ECC.',
          impact: {
            problem:
              'os algoritmos de chave pública usados hoje não resistem a um computador quântico grande o bastante.',
            result:
              'Meu TCC: um túnel TLS 1.3 entre duas máquinas em que a troca de chaves e os certificados das duas pontas usam os algoritmos pós-quânticos padronizados pelo NIST em 2024. Depois de fazer funcionar, comparei com duas configurações clássicas.'
          },
          topics: ['Go 1.27', 'Ghostunnel', 'OpenSSL 3.6', 'TLS 1.3', 'ML-KEM', 'ML-DSA', 'Wireshark'],
          publishedAt: '2026-12-10',
          status: 'live',
          coverImage: '/project-media/proxy-tls-pos-quantico/capa-codigo.png',
          coverAlt: 'Trecho do git diff com a mudança na configuração TLS do Ghostunnel.',
          coverPosition: '0% 40%',
          detailImage: '/project-media/proxy-tls-pos-quantico/tunel-poster.jpg',
          detailVideo: '/project-media/proxy-tls-pos-quantico/tunel.mp4',
          detailImageAlt:
            'Gravação dos quatro terminais: o cliente envia uma mensagem pelo túnel, o servidor recebe e responde.',
          detailCaption:
            'O túnel funcionando: a mensagem do cliente chega ao servidor e a resposta volta, com os registros dos dois Ghostunnel ao lado.',
          hasDetails: true
        },
        {
          slug: 'modelagem-computacional',
          index: '02',
          title: 'Modelagem computacional do consumo de energia',
          summary: 'Agrupa bairros de Salvador pelo perfil de consumo de energia usando K-Means.',
          impact: {
            problem: 'identificar perfis semelhantes de consumo e perdas em uma base sem rótulos.',
            result:
              'O objetivo deste projeto é agrupar bairros e regiões de Salvador conforme seus perfis de consumo de energia elétrica, permitindo monitorar quais áreas da cidade apresentam maior consumo.'
          },
          publishedAt: '2026-06-17',
          repoUrl: 'https://github.com/abreulud/ModelagemComputacional',
          status: 'live',
          coverImage: '/project-media/modelagem-computacional/capa-grafico.svg',
          coverAlt: 'Gráfico de barras com uma linha de tendência subindo.',
          detailImage: '/project-media/modelagem-computacional/grafico-clusters.png',
          detailImageAlt:
            'Gráfico de dispersão dos bairros de Salvador agrupados por perfil de consumo de energia.',
          hasDetails: true
        },
        {
          slug: 'guitar-desktop',
          index: '03',
          title: 'Guitar Desktop',
          summary: 'Um desktop retrô no estilo Windows XP para gravar guitarra com backing tracks.',
          impact: {
            problem: 'gravar guitarra exigia alternar entre câmera, backing tracks e referências.',
            result:
              'Este projeto é um desktop retrô inspirado no Windows XP e nas interfaces dos anos 2000. Ele serve como cenário interativo para fazer anotações de músicas, gravar performances e reproduzir backing tracks.'
          },
          publishedAt: '2026-08-14',
          repoUrl: 'https://github.com/abreulud/guitar_desktop',
          demoUrl: 'https://abreulud.github.io/guitar_desktop/',
          status: 'live',
          coverImage: '/project-media/guitar-desktop/desktop.webp',
          coverAlt: 'Guitar Desktop com webcam, player, anotações, arquivos e cifras abertas.',
          hasDetails: true
        }
      ]
    }
  },
  en: {
    meta: {
      description:
        'Professional portfolio of Ludmilla Abreu: web development, cybersecurity and research.'
    },
    navigation: {
      home: 'home',
      experience: 'experience',
      projects: 'projects',
      blog: 'write-ups'
    },
    accessibility: {
      mainNavigation: 'Main navigation',
      languageSelector: 'Select language',
      switchToLightTheme: 'Switch to light theme',
      switchToDarkTheme: 'Switch to dark theme',
      profilePhoto: 'Photo of Ludmilla Abreu',
      homeLink: 'Home'
    },
    profile: {
      roleStart: 'Computer Science student focused on',
      webSecurity: 'cybersecurity',
      roleConnector: 'and',
      backendDevelopment: 'back-end development',
      availability: 'available for projects and opportunities',
      resume: {
        label: 'Download resume',
        // Troca pelo PDF em inglês quando ele existir em /public.
        href: '/CV%20-%20Ludmilla%20Abreu%20%28Tecnologia%29.pdf',
        fileName: 'CV - Ludmilla Abreu (Tecnologia).pdf'
      }
    },
    posts: {
      sectionTitle: 'Write-ups and notes',
      pageIntro: 'Here I document what I learn.',
      minutesRead: 'min read',
      viewAllPosts: 'view all posts',
      homeIntro:
        'Reports from the security labs and challenges I work on, with the reasoning behind each step of the investigation.',
      filterLabel: 'Filter by category',
      filterAll: 'all',
      emptyFilter: 'Nothing in this category yet.',
      inProgressLabel: 'in progress',
      placeholderLabel: 'coming soon',
      backToBlog: 'back to write-ups',
      notFoundTitle: 'Post not found',
      notFoundText: 'This post does not exist or does not have a published page yet.',
      items: [
        {
          slug: 'oceansec-osint',
          title: 'OceanSec: Information Gathering Activity (OSINT)',
          excerpt:
            'An OSINT analysis of a fictional cybersecurity services company, mapping sensitive documents, repositories, assets and internal systems.',
          category: 'writeup',
          publishedAt: '2026-07',
          hasDetails: true
        },
        {
          slug: 'next-publication',
          title: 'Next publication',
          excerpt: 'This space will be filled with new content soon.',
          category: 'learning',
          placeholder: true
        }
      ]
    },
    article: {
      onThisPage: 'On this page',
      minutesLeft: 'min left',
      finished: 'finished reading',
      end: 'end',
      sections: 'sections'
    },
    footer: {
      title: 'Contact',
      text: 'To talk about a project or research, reach me on LinkedIn.',
      resumeLabel: 'Resume',
      rights: 'All rights reserved.'
    },
    experience: {
      pageTitle: 'Experience',
      pageIntro: 'Where I have worked and done research. Open each position to see details and stack.',
      stackLabel: 'stack',
      achievementsLabel: 'Achievements',
      toolboxLabel: 'Technologies and tools',
      entries: [
        {
          slug: 'security-researcher',
          period: 'Dec 2025 – present',
          duration: '8 months',
          company: 'QuIIN',
          role: 'IT Researcher in Quantum Cryptography',
          description:
            'Research on integrating CV-QKD systems with classical networks, adapting TLS and PKI protocols for the consumption of cryptographic keys by quantum hardware. Development of a proxy to test REST APIs over HTTPS using post-quantum digital certificates, as well as technical reports and scientific documentation related to the research project.',
          skills: ['Go', 'Linux', 'TLS', 'PKI', 'REST API', 'Shell Script', 'VirtualBox']
        },
        {
          slug: 'technology-and-data',
          period: 'Dec 2024 – Dec 2025',
          duration: '1 year',
          company: 'Sicoob',
          role: 'Technology Intern',
          description:
            'Provided technical support to internal users with hardware, software, access and system issues. Participated in data migration, process automation and technical documentation projects.',
          skills: ['SQL Server', 'ASP.NET', 'JavaScript', 'AnyDesk', 'EDR CrowdStrike']
        },
        {
          slug: 'networks',
          period: 'Apr 2024 – Dec 2024',
          duration: '9 months',
          company: 'Saltur',
          role: 'IT Intern',
          description:
            'Provided hardware, software and network support, including switch maintenance and help desk requests. Also assisted with internal systems and the deployment of a government application during Carnival.',
          skills: ['GLPI', 'C#', 'HTML/CSS', 'Networking', 'Active Directory']
        },
        {
          slug: 'technical-support-unip',
          period: 'Nov 2023 – Apr 2024',
          duration: '6 months',
          company: 'UNIP',
          role: 'IT Intern',
          description:
            'Performed computer maintenance and formatting, and operating system installation. Updated documents in the university’s internal system and registered students’ biometric data, as well as supporting administrative routines.',
          skills: ['Hardware', 'Technical Support', 'Administration']
        }
      ],
      toolbox: [
        { label: 'Development', items: ['Python', 'Go', 'JavaScript', 'SQL', 'REST API'] },
        { label: 'Networks & Security', items: ['TCP/IP · DNS', 'TLS/PKI', 'Wireshark', 'Nmap', 'Burp Suite', 'EDR/XDR'] },
        { label: 'Systems & Support', items: ['Linux', 'Windows', 'Docker', 'Grafana', 'Git/GitHub'] }
      ]
    },
    projects: {
      sectionTitle: 'My projects',
      pageTitle: 'My Builds',
      pageIntro: 'College and personal projects, each with the problem it solves.',
      inProgressLabel: 'in progress',
      problemLabel: 'Problem',
      resultLabel: 'Result',
      sourceCode: 'Source code',
      viewDemo: 'View demo',
      backToProjects: 'back to projects',
      notFoundTitle: 'Project not found',
      notFoundText: 'This project does not exist or does not have a published page yet.',
      comingSoon: 'Coming soon',
      viewAllProjects: 'view all projects',
      previousProjects: 'Previous projects',
      nextProjects: 'Next projects',
      items: [
        {
          slug: 'proxy-tls-pos-quantico',
          index: '01',
          title: 'Post‑quantum TLS proxy with mutual authentication',
          summary:
            'I adapted Ghostunnel to use ML-KEM and ML-DSA on both ends and measured the cost against RSA and ECC.',
          impact: {
            problem:
              'the public-key algorithms in use today would not hold up against a large enough quantum computer.',
            result:
              'My capstone project: a TLS 1.3 tunnel between two machines where the key exchange and the certificates on both ends use the post-quantum algorithms NIST standardized in 2024. Once it worked, I compared it with two classical setups.'
          },
          topics: ['Go 1.27', 'Ghostunnel', 'OpenSSL 3.6', 'TLS 1.3', 'ML-KEM', 'ML-DSA', 'Wireshark'],
          publishedAt: '2026-12-10',
          status: 'live',
          coverImage: '/project-media/proxy-tls-pos-quantico/capa-codigo.png',
          coverAlt: "Snippet of the git diff with the change to Ghostunnel's TLS configuration.",
          coverPosition: '0% 40%',
          detailImage: '/project-media/proxy-tls-pos-quantico/tunel-poster.jpg',
          detailVideo: '/project-media/proxy-tls-pos-quantico/tunel.mp4',
          detailImageAlt:
            'Recording of the four terminals: the client sends a message through the tunnel, and the server receives it and replies.',
          detailCaption:
            "The tunnel working: the client's message reaches the server and the reply comes back, with both Ghostunnel logs alongside.",
          hasDetails: true
        },
        {
          slug: 'modelagem-computacional',
          index: '02',
          title: 'Computational modeling of energy consumption',
          summary: 'Groups Salvador neighborhoods by energy consumption profile using K-Means.',
          impact: {
            problem: 'identify similar consumption and loss profiles in an unlabeled dataset.',
            result:
              'The goal of this project is to group neighborhoods and regions of Salvador by their electricity consumption profiles, making it possible to monitor which areas of the city consume the most energy.'
          },
          publishedAt: '2026-06-17',
          repoUrl: 'https://github.com/abreulud/ModelagemComputacional',
          status: 'live',
          coverImage: '/project-media/modelagem-computacional/capa-grafico.svg',
          coverAlt: 'Bar chart with a rising trend line.',
          detailImage: '/project-media/modelagem-computacional/grafico-clusters.png',
          detailImageAlt:
            'Scatter plot of Salvador neighborhoods grouped by energy consumption profile.',
          hasDetails: true
        },
        {
          slug: 'guitar-desktop',
          index: '03',
          title: 'Guitar Desktop',
          summary: 'A retro Windows XP style desktop for recording guitar over backing tracks.',
          impact: {
            problem: 'recording guitar required switching between camera, backing tracks and references.',
            result:
              'This project is a retro desktop inspired by Windows XP and 2000s-era interfaces. It serves as an interactive setting for taking song notes, recording performances and playing backing tracks.'
          },
          publishedAt: '2026-08-14',
          repoUrl: 'https://github.com/abreulud/guitar_desktop',
          demoUrl: 'https://abreulud.github.io/guitar_desktop/',
          status: 'live',
          coverImage: '/project-media/guitar-desktop/desktop.webp',
          coverAlt: 'Guitar Desktop with webcam, player, notes, files and guitar tabs open.',
          hasDetails: true
        }
      ]
    }
  }
}

