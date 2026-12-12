import { projects } from '../projects'
import { useState } from 'react'
import { ProjectPreview } from './MacBook'

export default function Projects({ onDetails }) {
  const [selectedFilter, setSelectedFilter] = useState('All')

  const categories = ['All', 'Full Stack', 'Web Applications', 'Design & 3D']

  const filteredProjects = selectedFilter === 'All'
    ? projects
    : projects.filter(p => p.category === selectedFilter)

  return (
    <section id="projects" className="section" aria-label="Featured Projects">
      <div className="container">
        <h2>Selected projects<span>.</span></h2>

        {/* Category Filters */}
        <div className="projects-filter-bar" role="group" aria-label="Project filter categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${selectedFilter === cat ? 'active' : ''}`}
              onClick={() => setSelectedFilter(cat)}
              aria-pressed={selectedFilter === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className={project.featured ? 'project-card featured' : 'project-card'}>
              <ProjectPreview project={project} />
              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.shortDesc}</p>

                {/* Tags */}
                <div className="project-tags-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tech-tag">{tag}</span>
                  ))}
                </div>

                {/* Footer & Actions */}
                <div className="project-card-footer">
                  <div className="project-meta-info">
                    <span className="project-meta-pill">{project.stats.time}</span>
                    <span className="project-meta-pill">{project.stats.team}</span>
                  </div>

                  <div className="project-card-actions">
                    <button
                      className="btn-card-action btn-card-primary"
                      onClick={() => onDetails(project)}
                      aria-haspopup="dialog"
                    >
                      Details
                    </button>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-card-action"
                        aria-label={project.linkLabel}
                        title={project.linkLabel}
                      >
                        {project.featured && project.linkLabel}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          <polyline points="15 3 21 3 21 9"></polyline>
                          <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
