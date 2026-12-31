import { createContentLoader } from 'vitepress'
import type { BlogPostMeta } from '@mizauka/valance-ui-vitepress-theme'

declare const data: BlogPostMeta[]
export { data }

function stripMarkdown(md: string): string {
  return md
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function formatFrontmatterDate(raw: unknown): string {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10)
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
      return trimmed.slice(0, 10)
    }
    const parsed = new Date(trimmed)
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10)
    }
  }
  return '2026-12-30'
}

export default createContentLoader('posts/*.md', {
  includeSrc: true,
  excerpt: true,
  transform(rawData): BlogPostMeta[] {
    return rawData
      .map((page) => {
        const fm = page.frontmatter || {}
        const src = page.src || ''
        const plain = stripMarkdown(src)
        const cjkCount = (plain.match(/[\u4e00-\u9fa5]/g) || []).length
        const wordTokens = (plain.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length
        const wordCount = cjkCount + wordTokens
        const readingMinutes = Math.max(1, Math.ceil(wordCount / 360))
        const date = formatFrontmatterDate(fm.date)

        return {
          url: page.url,
          title: String(fm.title || '未命名文章'),
          date,
          dateText: date,
          category: fm.category ? String(fm.category) : '随笔',
          tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
          excerpt:
            (fm.description ? String(fm.description) : '') ||
            stripMarkdown(page.excerpt || '').slice(0, 140),
          featured: Boolean(fm.featured),
          author: fm.author ? String(fm.author) : 'Mizauka',
          wordCount,
          readingMinutes,
          plainText: plain.slice(0, 2400),
        }
      })
      .sort((a, b) => (b.date > a.date ? 1 : -1))
  },
})
