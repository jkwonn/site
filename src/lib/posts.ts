import { parsePost, type Post, type PostCategory } from './frontmatter'

export type { Post }

const postFiles = import.meta.glob(['../posts/daily/*.md', '../posts/writing/*.md'], {
  eager: true, query: '?raw', import: 'default',
})

export function getAllPosts(): Post[] {
  const posts: Post[] = []

  for (const path in postFiles) {
    const raw = postFiles[path] as string
    const parts = path.split('/')
    const filename = parts[parts.length - 1]
    const category = parts[parts.length - 2] as PostCategory
    posts.push(parsePost(raw, filename, category))
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug)
}
