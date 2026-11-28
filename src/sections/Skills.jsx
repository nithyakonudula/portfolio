import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { skillGroups } from '../data/skills'

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Skills I’m building with."
          description="A practical overview of my current foundations and technologies I am actively learning."
        />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <SkillCard key={group.title} group={group} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
