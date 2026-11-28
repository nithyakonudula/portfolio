import SectionHeading from '../components/SectionHeading'
import { GraduationCap, Code2, Rocket } from 'lucide-react'

function About() {
  return (
    <section className="section" id="about">
      <div className="section-container">
        <SectionHeading eyebrow="About Me" title="A student focused on building, learning and improving." />
        <div className="about-grid">
          <div className="about-copy">
            <p>
              I am currently pursuing a <strong>B.Tech in Computer Science and Engineering (Artificial Intelligence and Data Sciences)</strong> at SASTRA Deemed University. I enjoy understanding how software works and turning ideas into useful applications.
            </p>
            <p>
              My foundation includes C++ and basic Data Structures and Algorithms, alongside hands-on experience building frontend applications with HTML, CSS and JavaScript. I am now improving my React.js skills and learning backend development to work toward full-stack applications.
            </p>
            <p>
              I am interested in practical problem-solving, collaborating with others and participating in technical challenges and hackathons as opportunities to learn.
            </p>
          </div>
          <div className="about-cards">
            <article><span><GraduationCap /></span><div><h3>Education</h3><p>B.Tech CSE (AI & DS)</p></div></article>
            <article><span><Code2 /></span><div><h3>Development</h3><p>Frontend and growing full-stack skills</p></div></article>
            <article><span><Rocket /></span><div><h3>Mindset</h3><p>Curious, collaborative and consistent</p></div></article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
