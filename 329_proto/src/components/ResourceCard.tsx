import type { Resource } from '../data'
import Icon from './Icon'

interface ResourceCardProps {
  resource: Resource;
}

function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <div className="resource-card">
      <div className="resource-header">
        <h3 className="resource-title">{resource.title}</h3>
        <div className="resource-tags">
          {resource.tags.map(tag => (
            <span key={tag} className="resource-tag">{tag}</span>
          ))}
        </div>
      </div>
      <p className="resource-description">{resource.description}</p>
      <a 
        href={resource.link} 
        className="resource-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        Learn More <Icon name="arrow" size={14} />
      </a>
    </div>
  )
}

export default ResourceCard
