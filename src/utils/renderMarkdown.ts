import MarkdownIt from 'markdown-it'

// html ligado porque os .md são escritos por mim e alguns têm gráficos e diagramas em HTML
const markdown = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
})

const defaultLinkOpen = markdown.renderer.rules.link_open

markdown.renderer.rules.link_open = (
  tokens,
  index,
  options,
  environment,
  renderer
) => {
  const href = tokens[index].attrGet('href')

  if (
    typeof href === 'string' &&
    (href.startsWith('http://') || href.startsWith('https://'))
  ) {
    tokens[index].attrSet('target', '_blank')
    tokens[index].attrSet('rel', 'noopener noreferrer')
  }

  if (defaultLinkOpen) {
    return defaultLinkOpen(tokens, index, options, environment, renderer)
  }

  return renderer.renderToken(tokens, index, options)
}

export interface ArticleHeading {
  id: string
  label: string
}

export interface ArticleSection extends ArticleHeading {
  subsections: ArticleHeading[]
}

interface MarkdownDocument {
  html: string
  sections: ArticleSection[]
}

function plainText(source: string) {
  return source
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function headingId(label: string, usedIds: Map<string, number>) {
  const baseId = label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'topico'
  const occurrence = usedIds.get(baseId) ?? 0

  usedIds.set(baseId, occurrence + 1)
  return occurrence === 0 ? baseId : `${baseId}-${occurrence + 1}`
}

export function renderMarkdownDocument(source: string): MarkdownDocument {
  const environment = {}
  const tokens = markdown.parse(source, environment)
  const sections: ArticleSection[] = []
  const usedIds = new Map<string, number>()

  tokens.forEach((token, index) => {
    if (token.type !== 'heading_open') return
    if (token.tag !== 'h2' && token.tag !== 'h3') return

    const label = plainText(tokens[index + 1]?.content ?? '')
    const id = headingId(label, usedIds)
    token.attrSet('id', id)

    if (token.tag === 'h2') {
      sections.push({ id, label, subsections: [] })
    } else {
      sections.at(-1)?.subsections.push({ id, label })
    }
  })

  return {
    html: markdown.renderer.render(tokens, markdown.options, environment),
    sections
  }
}
