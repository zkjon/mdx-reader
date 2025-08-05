import { NextRequest, NextResponse } from 'next/server'
import { getTutorials } from '@/lib/tutorials'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    
    const tutorials = getTutorials()
    
    if (!query) {
      return NextResponse.json(tutorials)
    }
    
    const filtered = tutorials.filter(tutorial =>
      tutorial.title.toLowerCase().includes(query.toLowerCase()) ||
      tutorial.description.toLowerCase().includes(query.toLowerCase()) ||
      tutorial.category?.toLowerCase().includes(query.toLowerCase()) ||
      tutorial.tags?.some((tag: string) => tag.toLowerCase().includes(query.toLowerCase()))
    )
    
    return NextResponse.json(filtered)
  } catch (error) {
    console.error('Error searching tutorials:', error)
    return NextResponse.json({ error: 'Error searching tutorials' }, { status: 500 })
  }
}