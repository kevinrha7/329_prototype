import { useState } from 'react'
import { buckets, bucketIcons, resources } from '../data'
import Icon from './Icon'

interface HomePageProps {
  onCategoryClick: (bucket: string) => void;
}

function HomePage({ onCategoryClick }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredResources = searchQuery.trim() 
    ? resources.filter(resource => 
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        resource.bucket.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  const showSearchResults = searchQuery.trim().length > 0

  return (
    <div className="home-page">
      {/* Northwestern Header */}
      <div className="nu-header">
        <div className="nu-logo-section">
          <h1 className="nu-logo">NORTHWESTERN UNIVERSITY</h1>
          <div className="nu-subtitle">Student Resources</div>
        </div>
      </div>

      <header className="home-header">
        <h1 className="home-title">Find The Support You Need</h1>
        <p className="home-subtitle">Quickly And Clearly</p>
      </header>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-container">
          <Icon name="search" size={20} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search resources by name, category, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              className="search-clear" 
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <Icon name="close" size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Search Results or Categories */}
      {showSearchResults ? (
        <div className="search-results">
          <div className="search-results-header">
            <h2>{filteredResources.length} results found</h2>
          </div>
          {filteredResources.length > 0 ? (
            <div className="resources-grid">
              {filteredResources.map((resource) => (
                <div key={resource.id} className="resource-card">
                  <div className="resource-header">
                    <h3 className="resource-title">{resource.title}</h3>
                    <div className="resource-tags">
                      {resource.tags.map((tag) => (
                        <span key={tag} className="resource-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <p className="resource-description">{resource.description}</p>
                  <div className="resource-footer">
                    <span className="resource-bucket-label">{resource.bucket}</span>
                    <a 
                      href={resource.link} 
                      className="resource-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Learn More <Icon name="arrow" size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No resources found matching "{searchQuery}"</p>
              <button className="clear-search" onClick={() => setSearchQuery('')}>
                Clear Search
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="categories-intro">
            <h2>Browse by Category</h2>
          </div>
          <div className="category-grid">
            {buckets.map((bucket) => (
              <button
                key={bucket}
                className="category-card"
                onClick={() => onCategoryClick(bucket)}
              >
                <Icon name={bucketIcons[bucket]} size={56} className="category-icon" />
                <h3 className="category-title">{bucket}</h3>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default HomePage
