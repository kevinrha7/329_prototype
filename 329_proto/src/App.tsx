import { useState, useEffect } from 'react'
import HomePage from './components/HomePage'
import CategoryPage from './components/CategoryPage'

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'category'>('home')
  const [selectedBucket, setSelectedBucket] = useState<string>('')

  // Simple hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1)
      if (hash.startsWith('category/')) {
        const bucket = decodeURIComponent(hash.replace('category/', ''))
        setSelectedBucket(bucket)
        setCurrentView('category')
      } else {
        setCurrentView('home')
      }
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigateToCategory = (bucket: string) => {
    window.location.hash = `category/${encodeURIComponent(bucket)}`
  }

  const navigateToHome = () => {
    window.location.hash = ''
  }

  return (
    <div className="app">
      {currentView === 'home' ? (
        <HomePage onCategoryClick={navigateToCategory} />
      ) : (
        <CategoryPage 
          bucket={selectedBucket} 
          onBackClick={navigateToHome}
        />
      )}
    </div>
  )
}

export default App
