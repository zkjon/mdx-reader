'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { BookOpen, Home, Search, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [allTutorials, setAllTutorials] = useState<any[]>([])

  useEffect(() => {
    const loadTutorials = async () => {
      try {
        const response = await fetch('/api/search')
        if (response.ok) {
          const tutorials = await response.json()
          setAllTutorials(tutorials)
        }
      } catch (error) {
        console.error('Error loading tutorials:', error)
      }
    }
    loadTutorials()
  }, [])

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([])
      return
    }

    const searchTutorials = async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
        if (response.ok) {
          const results = await response.json()
          setSearchResults(results)
        }
      } catch (error) {
        console.error('Error searching tutorials:', error)
        setSearchResults([])
      }
    }

    const debounceTimer = setTimeout(searchTutorials, 300)
    return () => clearTimeout(debounceTimer)
  }, [searchQuery])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchResults.length > 0) {
      router.push(`/tutorial/${searchResults[0].slug}`)
      setIsSearchOpen(false)
      setSearchQuery('')
    }
  }

  const closeSearch = () => {
    setIsSearchOpen(false)
    setSearchQuery('')
    setSearchResults([])
  }

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">Tutorials</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="/"
              className={`nav-link ${
                pathname === '/' ? 'active' : ''
              }`}
            >
              <Home className="h-4 w-4 inline mr-1" />
              Home
            </Link>
            <Link
              href="/categorias"
              className={`nav-link ${
                pathname === '/categorias' ? 'active' : ''
              }`}
            >
              Categories
            </Link>
          </div>

          {/* Search */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => isSearchOpen ? closeSearch() : setIsSearchOpen(true)}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors"
              aria-label={isSearchOpen ? "Close search" : "Search"}
            >
              {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4">
            <div className="max-w-2xl mx-auto relative">
              <form onSubmit={handleSearchSubmit}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tutorials..."
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  autoFocus
                />
              </form>
              
              {/* Search Results */}
              {searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
                  {searchResults.length > 0 ? (
                    <div className="p-2">
                      <div className="text-xs text-gray-500 dark:text-gray-400 px-3 py-2 border-b border-gray-200 dark:border-gray-700">
                        {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                      </div>
                      {searchResults.map((tutorial) => (
                        <Link
                          key={tutorial.slug}
                          href={`/tutorial/${tutorial.slug}`}
                          onClick={closeSearch}
                          className="block p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
                        >
                          <div className="font-medium text-gray-900 dark:text-white">
                            {tutorial.title}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                            {tutorial.description}
                          </div>
                          {tutorial.category && (
                            <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                              {tutorial.category}
                            </div>
                          )}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                      No tutorials found matching "<span className="font-medium">{searchQuery}</span>"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}