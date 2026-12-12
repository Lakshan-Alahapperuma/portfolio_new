// The display cutout is measured against Mobile FIRST's 800 × 489 frame.
// https://www.webmobilefirst.com/mockups/apple-macbook-pro-16-2021/
export default function MacBook({ children }) {
  return (
    <div className="macbook-frame">
      <div className="macbook-screen">{children}</div>
    </div>
  )
}

export function ProjectPreview({ project }) {
  return (
    <div className="project-cover" aria-hidden="true"
      style={{ '--cover': 'url("' + (project.screenshot || project.cover) + '")' }}>
      <MacBook>
        {project.screenshot ? (
          <img src={project.screenshot} alt="" />
        ) : (
          <div className="project-photo">{project.title.split(' — ')[0]}</div>
        )}
      </MacBook>
    </div>
  )
}
