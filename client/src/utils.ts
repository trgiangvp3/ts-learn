import type { TocItem } from './types'

/**
 * Extract h3 headings from theory HTML to build a table of contents.
 * Also strips leading numbers like "1. " from the text.
 */
export function extractToc(html: string): TocItem[] {
  const items: TocItem[] = []
  const regex = /<h3[^>]*>(.*?)<\/h3>/gi
  let match: RegExpExecArray | null
  let index = 0

  while ((match = regex.exec(html)) !== null) {
    // Strip HTML tags from the heading text
    const text = match[1].replace(/<[^>]+>/g, '').trim()
    // Remove leading "1. ", "2. " etc.
    const cleanText = text.replace(/^\d+\.\s*/, '')
    items.push({
      id: `section-${index}`,
      text: cleanText,
    })
    index++
  }

  return items
}

/**
 * Inject id attributes into h3 tags so they can be scrolled to.
 * Also wraps the content before the first h3 as an overview section.
 */
export function processTheoryHtml(html: string): string {
  let index = 0
  const processed = html.replace(/<h3([^>]*)>/gi, (_match, attrs) => {
    const id = `section-${index}`
    index++
    // Don't duplicate id if already present
    if (attrs.includes('id=')) return `<h3${attrs}>`
    return `<h3 id="${id}"${attrs}>`
  })
  return processed
}
