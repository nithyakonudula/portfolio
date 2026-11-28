function SectionHeading({ eyebrow, title, description }) {
  return (
    <header className="section-heading">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  )
}

export default SectionHeading
