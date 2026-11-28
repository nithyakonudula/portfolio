import SectionHeading from '../components/SectionHeading'
import { Trophy } from 'lucide-react'

function Achievements() {
  return (
    <section className="section achievements-section">
      <div className="section-container">
        <SectionHeading eyebrow="Achievements & Activities" title="Looking forward to new milestones." />
        <div className="achievements-empty">
          <span className="achievement-icon"><Trophy size={22} /></span>
          <div>
            <h3>My next chapter is in progress</h3>
            <p>Verified hackathons, technical events, certifications and coding achievements will be added here as I earn them.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements
