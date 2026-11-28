import SectionHeading from '../components/SectionHeading'
import { learningTopics } from '../data/learning'
import { ArrowRight } from 'lucide-react'

function CurrentlyLearning() {
  return (
    <section className="section learning-section">
      <div className="section-container">
        <SectionHeading eyebrow="Currently Exploring" title="Growing one skill at a time." />
        <div className="learning-grid">
          {learningTopics.map((topic) => (
            <div className="learning-item" key={topic}>
              <ArrowRight size={16} />
              <span>{topic}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CurrentlyLearning
