import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Mail } from 'lucide-react'

function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="availability"><i></i> Open to learning opportunities</span>
          <h1>Hi, I'm <span>Nithya Konudula.</span></h1>
          <p className="hero-role">Computer Science Student <b>·</b> Aspiring Full Stack Developer <b>·</b> Problem Solver</p>
          <p className="hero-description">
            I enjoy turning ideas into interactive experiences and building practical web applications while continuously improving my programming and problem-solving skills.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">View My Projects <ArrowDown size={17} /></a>
            <a href="mailto:nithyakonudula08@gmail.com" className="button button-secondary"><Mail size={17} /> Contact Me</a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href="https://github.com/nithyakonudula" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.75 2.45 3.63 1.74.1-.73.39-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.28c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/konudula-nithya-528230363/" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 .02-3.1A1.55 1.55 0 0 1 7 8.22ZM18.34 18h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.08-1.6 2.2V18h-2.67V9.4h2.56v1.18h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.1Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          aria-label="Abstract developer workspace illustration"
        >
          <div className="code-orbit orbit-one"></div>
          <div className="code-orbit orbit-two"></div>
          <div className="code-window">
            <div className="code-window-bar">
              <i></i><i></i><i></i>
              <span>portfolio.jsx</span>
            </div>
            <div className="code-content">
              <div><b>01</b><span className="code-keyword">const</span> student = <span className="code-cyan">{'{'}{'{'}</span></div>
              <div><b>02</b>&nbsp;&nbsp;name: <span className="code-green">'Nithya'</span>,</div>
              <div><b>03</b>&nbsp;&nbsp;focus: <span className="code-green">'Full Stack'</span>,</div>
              <div><b>04</b>&nbsp;&nbsp;learning: <span className="code-cyan">true</span></div>
              <div><b>05</b><span className="code-cyan">{'}'}</span></div>
            </div>
          </div>
          <div className="visual-badge badge-react"><span>⚛</span> React</div>
          <div className="visual-badge badge-code"><span>&lt;/&gt;</span> Code</div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
