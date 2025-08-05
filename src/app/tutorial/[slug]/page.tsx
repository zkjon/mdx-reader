import { notFound } from 'next/navigation'
import { getTutorialBySlug, getTutorials } from '@/lib/tutorials'
import { ArrowLeft, Calendar, Clock, Tag, User } from 'lucide-react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkBreaks from 'remark-breaks'

interface TutorialPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const tutorials = getTutorials()
  return tutorials.map((tutorial) => ({
    slug: tutorial.slug,
  }))
}

export async function generateMetadata({ params }: TutorialPageProps) {
  const tutorial = getTutorialBySlug(params.slug)
  
  if (!tutorial) {
    return {
      title: 'Tutorial no encontrado',
    }
  }
  
  return {
    title: `${tutorial.title} | Tutoriales Empresa`,
    description: tutorial.description,
  }
}

export default function TutorialPage({ params }: TutorialPageProps) {
  const tutorial = getTutorialBySlug(params.slug)
  
  if (!tutorial) {
    notFound()
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      {/* Navegación de regreso */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a tutoriales
        </Link>
      </div>
      
      {/* Header del tutorial */}
      <header className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            {tutorial.category && (
              <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-sm px-3 py-1 rounded-full">
                {tutorial.category}
              </span>
            )}
            {tutorial.tags && tutorial.tags.length > 0 && (
              <div className="flex items-center space-x-2">
                <Tag className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                <div className="flex space-x-2">
                  {tutorial.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {tutorial.title}
        </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
          {tutorial.description}
        </p>
        
        {/* Metadatos */}
        <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 pb-6">
          {tutorial.author && (
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {tutorial.author}
            </div>
          )}
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            Actualizado: {tutorial.lastUpdated}
          </div>
          {tutorial.readTime && (
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {tutorial.readTime}
            </div>
          )}
        </div>
      </header>
      
      {/* Contenido del tutorial */}
      <article className="prose prose-lg max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkBreaks]}
          components={{
            h1: ({children}) => <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">{children}</h1>,
            h2: ({children}) => <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">{children}</h2>,
            h3: ({children}) => <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">{children}</h3>,
            p: ({children}) => <p className="text-gray-700 leading-relaxed mb-4">{children}</p>,
            ul: ({children}) => <ul className="list-disc list-inside mb-4 text-gray-700 space-y-1">{children}</ul>,
            ol: ({children}) => <ol className="list-decimal list-inside mb-4 text-gray-700 space-y-1">{children}</ol>,
            li: ({children}) => <li className="mb-1">{children}</li>,
            a: ({children, href}) => <a href={href} className="text-blue-600 hover:text-blue-800 underline">{children}</a>,
            code: ({children, className}) => {
              const isInline = !className
              if (isInline) {
                return <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-sm font-mono">{children}</code>
              }
              return <code className="block bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono mb-4">{children}</code>
            },
            pre: ({children}) => <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto mb-4">{children}</pre>,
            blockquote: ({children}) => <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-4 bg-blue-50 py-2">{children}</blockquote>,
            table: ({children}) => <div className="overflow-x-auto mb-4"><table className="w-full border-collapse border border-gray-300">{children}</table></div>,
            th: ({children}) => <th className="bg-gray-100 border border-gray-300 px-4 py-2 text-left font-semibold">{children}</th>,
            td: ({children}) => <td className="border border-gray-300 px-4 py-2">{children}</td>,
            img: ({src, alt}) => <img src={src} alt={alt} className="rounded-lg shadow-sm my-6 max-w-full h-auto" />,
            hr: () => <hr className="my-8 border-gray-300" />
          }}
        >
          {tutorial.content}
        </ReactMarkdown>
      </article>
      
      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            ¿Encontraste algún error o tienes sugerencias? Contacta al equipo de documentación.
          </div>
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Ver más tutoriales →
          </Link>
        </div>
      </footer>
    </div>
  )
}