import { toISODate } from './formatListDate'

export const postCategories = ['daily', 'writing'] as const
export type PostCategory = typeof postCategories[number]

export interface Post {
  slug: string
  title: string
  date: string
  content: string
  category: PostCategory
}

// The containing folder chooses the tab; an explicit slug overrides the filename.
export function parsePost(raw: string, filename: string, category: PostCategory): Post {
  const { data, content } = parseFrontmatter(raw)
  return {
    slug: data.slug || filename.replace(/\.md$/, ''),
    title: data.title || 'Untitled',
    date: toISODate(data.date || ''),
    category,
    content,
  }
}

export function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  // Allow blank lines or a byte-order mark before the frontmatter delimiter.
  const lines = raw.trimStart().split('\n')
  const data: Record<string, string> = {}
  let contentStart = 0

  if (lines[0]?.trim() === '---') {
    for (let i = 1; i < lines.length; i++) {
      if (lines[i]?.trim() === '---') {
        contentStart = i + 1
        break
      }
      const match = lines[i]?.match(/^(\w+):\s*(.+)$/)
      if (match) {
        data[match[1]] = match[2]
      }
    }
  }

  return {
    data,
    content: lines.slice(contentStart).join('\n').trim(),
  }
}
