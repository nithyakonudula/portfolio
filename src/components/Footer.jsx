import { ArrowUp, Mail } from 'lucide-react'

const copyrightYear = new Date().getFullYear()

function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer-inner">
        <a className="footer-name" href="#home">Nithya Konudula</a>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-socials">
          <a href="https://github.com/nithyakonudula" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <span aria-hidden="true">GH</span>
          </a>
          <a href="https://www.linkedin.com/in/konudula-nithya-528230363/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <span aria-hidden="true">in</span>
          </a>
          <a href="mailto:nithyakonudula08@gmail.com" aria-label="Email">
            <Mail size={18} />
          </a>
          <button type="button" onClick={scrollToTop} aria-label="Back to top">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
      <p className="copyright">© {copyrightYear} Nithya Konudula. Built with React.</p>
    </footer>
  )
}

export default Footer
