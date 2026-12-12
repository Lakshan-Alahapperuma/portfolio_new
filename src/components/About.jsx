export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2>About me<span>.</span></h2>
        <div>
          <p>
            I’m a full-stack developer based in Sri Lanka. As a Software Engineer Intern at{' '}
            <strong>NMA Software</strong>, I build, test and deploy React interfaces and
            Java Spring Boot APIs for a live freight platform.
          </p>
          <p>
            I turned a single restaurant’s ordering app into a <a href="#projects">multi-restaurant platform</a>{' '}
            where each restaurant has its own storefront and AI waiter. I also built <strong>Nova</strong>,
            a local voice assistant for macOS that connects to 20 tools.
          </p>
          <p>
            At Uva Wellassa University, I study computer science and <a href="#research">research how to prioritize vulnerable dependencies in Rust projects</a>.
            I also served as Vice Chair of the university’s IEEE Computer Society student chapter.
          </p>
          <a className="about-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}
