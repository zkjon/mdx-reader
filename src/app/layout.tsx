import './globals.css'
import { Inter } from 'next/font/google'
import { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { MDXProvider } from '@/components/MDXProvider'
import ThemeToggle from '@/components/ThemeToggle'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Company Tutorials',
  description: 'Collection of tutorials and guides for the company',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
          <div className="fixed top-4 right-4 z-50">
            <ThemeToggle />
          </div>
          <Navigation />
          <main className="container mx-auto px-4 py-8">
            <MDXProvider>
              {children}
            </MDXProvider>
          </main>
        </div>
      </body>
    </html>
  )
}