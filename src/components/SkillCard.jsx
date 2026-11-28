import { BrainCircuit, Code2, LayoutTemplate, ServerCog } from 'lucide-react'

const icons = {
  code: Code2,
  layout: LayoutTemplate,
  server: ServerCog,
  brain: BrainCircuit,
}

function SkillCard({ group }) {
  const Icon = icons[group.icon]

  return (
    <article className="skill-card">
      <div className="skill-card-top">
        <span className="skill-icon"><Icon size={21} /></span>
        <span className="skill-status">{group.status}</span>
      </div>
      <h3>{group.title}</h3>
      <div className="skill-tags">
        {group.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  )
}

export default SkillCard
