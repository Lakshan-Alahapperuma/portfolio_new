export default function Hero() {
  return (
    <section id="home" className="container">
      <div className="hero">
        <div className="intro">
          <p className="hello">Hello, I’m</p>
          <h1><span className="name-line">Lakshan</span><br /><span className="name-line">Alahapperuma<span>.</span></span></h1>
          <p className="summary">Full-Stack Developer <span> &amp; </span> Software Engineer Intern<br />at NMA Software</p>
          <div className="actions">
            <a href="./resume.pdf" className="btn btn-primary" download="Nadun-Alahapperuma-CV.pdf">
              Download CV
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6"/>
              </svg>
            </a>
            <a href="#studio" className="btn work-link">My work <span>↗</span></a>
            <a href="#projects" className="btn direct-link">My work <span>↗</span></a>
          </div>
        </div>
        <div className="art">
          <svg viewBox="0 0 575 660" role="img" aria-label="Portrait of Lakshan Alahapperuma">
            <path className="wire" d="M8 150 558 76 285 595Z M80 270 545 395 12 575Z"/>
            {/* Clip the original event photograph at its native coordinates. */}
            <defs>
              <clipPath id="silhouette">
                <path clipRule="evenodd" d="M73 660 L73 570 68 533 64 488 69 448 68 413 Q73 372 82 368 Q94 355 159 335 L200 315 218 295 215 272 200 246 Q190 251 178 219 Q176 194 194 207 L191 184 183 163 181 147 184 138 182 129 187 130 179 111 190 119 182 101 194 105 198 94 200 101 212 96 219 96 224 89 228 92 226 87 Q242 85 263 95 Q305 102 317 119 L328 143 323 161 319 195 Q333 182 338 204 Q340 230 312 235 L309 275 330 296 Q360 297 396 315 Q456 326 461 340 L463 362 Q489 415 491 442 Q511 526 516 618 L516 660Z M423 516 425 546 431 544 430 519Z"/>
              </clipPath>
            </defs>
            <image href="./lakshan.png" width="575" height="864" clipPath="url(#silhouette)"/>
            <path className="wire front" d="M22 552 548 330 301 587 85 299 518 505"/>
          </svg>
        </div>
      </div>
      <div className="hero-base">
        <div className="social">
          <a
            href="https://github.com/Lakshan-Alahapperuma"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/lakshan-alahapperuma-9a038a218/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>

          <a className="social-icon-btn" href="mailto:nadunsawumya88@gmail.com" aria-label="Email Lakshan">
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>
            </svg>
          </a>
        </div>
        <a className="scroll" href="#about" aria-label="Scroll to About">↓</a>
        <span className="location">
          <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.6">
            <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>
          </svg>
          Based in Sri Lanka
        </span>
      </div>
    </section>
  )
}
