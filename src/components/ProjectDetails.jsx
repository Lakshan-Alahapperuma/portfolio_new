import { useEffect, useRef } from 'react'
import { ProjectPreview } from './MacBook'

export default function ProjectDetails({ project, onClose }) {
  const modalRef = useRef(null)
  useEffect(() => {
    const dialog = modalRef.current
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      trigger?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={modalRef} onCancel={onClose}
      className="project-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-dialog">
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project modal"
        >
          ✕
        </button>

        <div className="modal-preview">
          <ProjectPreview project={project} />
          <div className="project-tags-list">
            {project.tags.map(tag => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <div className="modal-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <div className="modal-category">{project.category}</div>
            {project.stats.time === 'Production' && (
              <span className="production-badge">
                ● In Production
              </span>
            )}
          </div>
          <h3 id="modal-project-title" className="modal-title">{project.title}</h3>
          <p className="modal-long-desc">{project.longDesc}</p>

          <h4 className="modal-features-title">Project highlights</h4>
          <ul className="modal-features-list">
            {project.features.map((feature, idx) => (
              <li key={idx}>
                <span className="modal-check-icon">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="modal-actions">
            {project.url && (
              <a className="btn btn-primary" href={project.url} target="_blank" rel="noopener noreferrer">
                {project.linkLabel} ↗
              </a>
            )}
            <a className="btn btn-outline" href="https://www.linkedin.com/in/lakshan-alahapperuma-9a038a218/" target="_blank" rel="noopener noreferrer">
              LinkedIn profile ↗
            </a>
          </div>
        </div>
      </div>
    </dialog>
  )
}
