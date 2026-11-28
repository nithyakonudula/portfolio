import { ExternalLink, Code2, ArrowUpRight } from 'lucide-react'

function ProjectPreview() {
  return (
    <div className="project-preview" aria-hidden="true">
      <div className="preview-window">
        <div className="preview-bar">
          <i></i><i></i><i></i>
        </div>
        <div className="preview-content">
          <div className="preview-sidebar">
            <span></span><span></span><span></span><span></span>
          </div>
          <div className="preview-main">
            <div className="preview-title"></div>
            <div className="preview-cards">
              <span></span><span></span><span></span>
            </div>
            <div className="preview-chart"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectPreview />
      <div className="project-card-body">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="project-features" aria-label={`${project.name} features`}>
          {project.features.slice(0, 4).map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="tech-list" aria-label="Technologies used">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <div className="project-actions">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="button button-small button-secondary">
            <Code2 size={16} /> View Code
          </a>
          {project.live ? (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="button button-small button-primary">
              Live Demo <ExternalLink size={15} />
            </a>
          ) : (
            <span className="project-status"><ArrowUpRight size={14} /> Live demo not available</span>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
