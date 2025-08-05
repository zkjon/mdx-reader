import { BookOpen, Clock, Users } from 'lucide-react'
import Link from 'next/link'
import { getTutorials } from '@/lib/tutorials'

export default function HomePage() {
  const tutorials = getTutorials()

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Tutorial Center
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Find step-by-step guides, best practices and resources to enhance your work
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 text-center transition-colors">
          <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{tutorials.length}</h3>
          <p className="text-gray-600 dark:text-gray-300">Tutorials</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 text-center transition-colors">
          <Clock className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">24/7</h3>
          <p className="text-gray-600 dark:text-gray-300">Available</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 text-center transition-colors">
          <Users className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Whole team</h3>
          <p className="text-gray-600 dark:text-gray-300">Full access</p>
        </div>
      </div>

      {/* Tutorials Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Available Tutorials</h2>
        {tutorials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((tutorial) => (
              <Link
                key={tutorial.slug}
                href={`/tutorial/${tutorial.slug}`}
                className="tutorial-card group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {tutorial.title}
                  </h3>
                  {tutorial.category && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {tutorial.category}
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {tutorial.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Updated: {tutorial.lastUpdated}</span>
                  {tutorial.readTime && (
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {tutorial.readTime}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No tutorials yet</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">Start by creating your first tutorial in the content/ folder</p>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 max-w-md mx-auto border border-gray-200 dark:border-gray-700 transition-colors">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Tip:</strong> Create .mdx files in the content/ folder to have them appear here automatically.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}