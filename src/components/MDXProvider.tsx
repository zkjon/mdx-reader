'use client'

import { MDXProvider as BaseMDXProvider } from '@mdx-js/react'
import { ReactNode } from 'react'
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react'

// Componentes personalizados para MDX
const components = {
  // Encabezados
  h1: (props: any) => (
    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-2" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4" {...props} />
  ),
  h3: (props: any) => (
    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-6 mb-3" {...props} />
  ),
  
  // Párrafos y texto
  p: (props: any) => (
    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4" {...props} />
  ),
  
  // Listas
  ul: (props: any) => (
    <ul className="list-disc list-inside mb-4 text-gray-700 dark:text-gray-300 space-y-1" {...props} />
  ),
  ol: (props: any) => (
    <ol className="list-decimal list-inside mb-4 text-gray-700 dark:text-gray-300 space-y-1" {...props} />
  ),
  li: (props: any) => (
    <li className="mb-1" {...props} />
  ),
  
  // Enlaces
  a: (props: any) => (
    <a className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline" {...props} />
  ),
  
  // Código
  code: (props: any) => {
    const { children, className } = props
    const isInline = !className
    
    if (isInline) {
      return (
        <code className="bg-gray-100 dark:bg-gray-800 text-red-600 dark:text-red-400 px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
      )
    }
    
    return (
      <code className="block bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono" {...props} />
    )
  },
  
  pre: (props: any) => (
    <pre className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-4 rounded-lg overflow-x-auto mb-4" {...props} />
  ),
  
  // Citas
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 italic text-gray-600 dark:text-gray-300 my-4 bg-blue-50 dark:bg-blue-900/20 py-2" {...props} />
  ),
  
  // Tablas
  table: (props: any) => (
    <div className="overflow-x-auto mb-4">
      <table className="w-full border-collapse border border-gray-300 dark:border-gray-600" {...props} />
    </div>
  ),
  th: (props: any) => (
    <th className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 px-4 py-2 text-left font-semibold text-gray-900 dark:text-white" {...props} />
  ),
  td: (props: any) => (
    <td className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-gray-700 dark:text-gray-300" {...props} />
  ),
  
  // Imágenes
  img: (props: any) => (
    <img className="rounded-lg shadow-sm my-6 max-w-full h-auto" {...props} />
  ),
  
  // Separador
  hr: (props: any) => (
    <hr className="my-8 border-gray-300 dark:border-gray-600" {...props} />
  ),
}

// Componentes de alerta personalizados
export function Alert({ type = 'info', children }: { type?: 'info' | 'warning' | 'error' | 'success', children: ReactNode }) {
  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    success: 'bg-green-50 border-green-200 text-green-800',
  }
  
  const icons = {
    info: Info,
    warning: AlertTriangle,
    error: AlertCircle,
    success: CheckCircle,
  }
  
  const Icon = icons[type]
  
  return (
    <div className={`border rounded-lg p-4 mb-4 flex items-start space-x-3 ${styles[type]}`}>
      <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1">{children}</div>
    </div>
  )
}

// Componente para código con título
export function CodeBlock({ title, children }: { title?: string, children: ReactNode }) {
  return (
    <div className="mb-4">
      {title && (
        <div className="bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 rounded-t-lg border-b">
          {title}
        </div>
      )}
      <div className={title ? 'rounded-b-lg' : 'rounded-lg'}>
        {children}
      </div>
    </div>
  )
}

// Agregar componentes personalizados
const extendedComponents = {
  ...components,
  Alert,
  CodeBlock,
}

export function MDXProvider({ children }: { children: ReactNode }) {
  return (
    <BaseMDXProvider components={extendedComponents}>
      <div className="prose max-w-none">
        {children}
      </div>
    </BaseMDXProvider>
  )
}