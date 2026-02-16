import { useState } from 'react'
import { resources, bucketIcons } from '../data'
import ResourceCard from './ResourceCard'
import SearchBar from './SearchBar'
import Icon from './Icon'

interface CategoryPageProps {
  bucket: string;
  onBackClick: () => void;
}

function CategoryPage({ bucket, onBackClick }: CategoryPageProps) {
  const [searchQuery, setSearchQuery] = useState('')

  // Filter resources by bucket
  const bucketResources = resources.filter(r => r.bucket === bucket)

  // Further filter by search query
  const filteredResources = bucketResources.filter(resource => {
    const query = searchQuery.toLowerCase()
    return (
      resource.title.toLowerCase().includes(query) ||
      resource.description.toLowerCase().includes(query) ||
      resource.tags.some(tag => tag.toLowerCase().includes(query))
    )
  })

  return (
    <div className="category-page">
      <div className="category-header">
        <button className="back-button" onClick={onBackClick}>
          <Icon name="back" size={16} /> Back to All Resources
        </button>
        <div className="category-title-section">
          <Icon name={bucketIcons[bucket]} size={64} className="category-icon-large" />
          <h1 className="category-page-title">{bucket}</h1>
        </div>
        <p className="resource-count">
          {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'} available
        </p>
      </div>

      <SearchBar 
        value={searchQuery} 
        onChange={setSearchQuery}
        placeholder="Search resources by title or tag..."
      />

      <div className="resources-grid">
        {filteredResources.length > 0 ? (
          filteredResources.map(resource => (
            <ResourceCard key={resource.id} resource={resource} />
          ))
        ) : (
          <div className="no-results">
            <p>No resources found matching "{searchQuery}"</p>
            <button onClick={() => setSearchQuery('')} className="clear-search">
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default CategoryPage
