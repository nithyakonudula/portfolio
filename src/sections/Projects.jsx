import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-container">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects that helped me learn."
          description="Each project represents a focused step in understanding frontend development and practical application design."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
