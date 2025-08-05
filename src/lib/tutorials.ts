import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export interface Tutorial {
  slug: string
  title: string
  description: string
  category?: string
  author?: string
  lastUpdated: string
  readTime?: string
  tags?: string[]
  content: string
}

const contentDirectory = path.join(process.cwd(), 'content')

export function getTutorials(): Tutorial[] {
  try {
    // Verificar si existe el directorio content
    if (!fs.existsSync(contentDirectory)) {
      return []
    }

    const fileNames = fs.readdirSync(contentDirectory)
    const tutorials = fileNames
      .filter(name => name.endsWith('.mdx'))
      .map(name => {
        const fullPath = path.join(contentDirectory, name)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)
        
        const slug = name.replace(/\.mdx$/, '')
        
        return {
          slug,
          title: data.title || slug,
          description: data.description || 'No description',
          category: data.category,
          author: data.author,
          lastUpdated: data.lastUpdated || new Date().toLocaleDateString('en-US'),
          readTime: data.readTime,
          tags: data.tags || [],
          content,
        } as Tutorial
      })
      .sort((a, b) => a.title.localeCompare(b.title))

    return tutorials
  } catch (error) {
    console.error('Error loading tutorials:', error)
    return []
  }
}

export function getTutorialBySlug(slug: string): Tutorial | null {
  try {
    const fullPath = path.join(contentDirectory, `${slug}.mdx`)
    
    if (!fs.existsSync(fullPath)) {
      return null
    }
    
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      slug,
      title: data.title || slug,
      description: data.description || 'No description',
      category: data.category,
      author: data.author,
      lastUpdated: data.lastUpdated || new Date().toLocaleDateString('en-US'),
      readTime: data.readTime,
      tags: data.tags || [],
      content,
    } as Tutorial
  } catch (error) {
    console.error('Error loading tutorial:', error)
    return null
  }
}

export function getTutorialsByCategory(category: string): Tutorial[] {
  const tutorials = getTutorials()
  return tutorials.filter(tutorial => tutorial.category === category)
}

export function getCategories(): string[] {
  const tutorials = getTutorials()
  const categories = tutorials
    .map(tutorial => tutorial.category)
    .filter(Boolean) as string[]
  
  return Array.from(new Set(categories)).sort()
}

export function searchTutorials(query: string): Tutorial[] {
  const tutorials = getTutorials()
  const lowercaseQuery = query.toLowerCase()
  
  return tutorials.filter(tutorial => 
    tutorial.title.toLowerCase().includes(lowercaseQuery) ||
    tutorial.description.toLowerCase().includes(lowercaseQuery) ||
    tutorial.content.toLowerCase().includes(lowercaseQuery) ||
    tutorial.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  )
}