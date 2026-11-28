import SectionHeading from '../components/SectionHeading'
import { GraduationCap, MapPin } from 'lucide-react'

function Education() {
  return (
    <section className="section" id="education">
      <div className="section-container">
        <SectionHeading eyebrow="Education" title="My academic foundation." />
        <article className="education-card">
          <div className="education-icon"><GraduationCap size={28} /></div>
          <div className="education-main">
            <span className="education-degree">B.Tech</span>
            <h3>Bachelor of Technology</h3>
            <p>Computer Science and Engineering — Artificial Intelligence and Data Science</p>
            <div className="education-meta">
              <span><MapPin size={15} /> SASTRA Deemed University</span>
            </div>
          </div>
          <div className="education-cgpa">
            <strong>9.1</strong>
            <span>CGPA</span>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Education
