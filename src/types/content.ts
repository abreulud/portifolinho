export type PostCategory =
  | 'ctf'
  | 'web-security'
  | 'privacy'
  | 'writeup'
  | 'learning'

export interface Post {
  slug: string
  title: string
  excerpt: string
  category: PostCategory
  // 'AAAA-MM-DD' ou só 'AAAA-MM'
  publishedAt?: string
  hasDetails?: boolean
  locked?: boolean
  placeholder?: boolean
}

export interface ExperienceEntry {
  slug: string
  period: string
  duration: string
  company: string
  location?: string
  role: string
  description: string
  skills: string[]
  // Fica escondido do site enquanto estiver vazio.
  achievements?: string[]
}

export interface ToolboxColumn {
  label: string
  items: string[]
}

export type ProjectStatus = 'live' | 'in-progress'

export interface ProjectImpact {
  problem: string
  result: string
}

export interface Project {
  slug: string
  index: string
  title: string
  // frase curta que aparece no card da home
  summary?: string
  impact?: ProjectImpact
  topics?: string[]
  publishedAt?: string
  repoUrl?: string
  demoUrl?: string
  status: ProjectStatus
  coverImage?: string
  coverAlt?: string
  // enquadramento da capa quando o centro da imagem não é a melhor parte
  coverPosition?: string
  detailImage?: string
  detailImageAlt?: string
  // vídeo curto em loop no lugar da imagem; detailImage vira a imagem parada
  detailVideo?: string
  detailCaption?: string
  hasDetails?: boolean
  locked?: boolean
}
