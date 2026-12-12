const WORDS_PER_MINUTE = 200

export function readingMinutes(markdown: string): number {
  // tira as tags HTML para não contar atributos como palavras
  const words = markdown.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}
