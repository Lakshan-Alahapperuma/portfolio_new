export default function Experience() {
  const experiences = [
    {
      role: 'Software Engineer Intern',
      organization: 'NMA Software',
      location: 'New York, NY, United States (Remote)',
      date: 'November 2025 — Present',
      desc: 'I work remotely with NMA Software on its freight platform and company website.',
      achievements: [
        'Build React screens and integrate them with Java Spring Boot REST APIs for NMA Freight.',
        'Develop and maintain the company website using HTML, CSS and Spring Boot.',
        'Test changes, trace bugs and review code with the team using Git and Bitbucket.',
        'Deploy the company website through Netlify and DailyRazor.'
      ]
    },
    {
      role: 'Full-stack university projects',
      organization: 'Uva Wellassa University of Sri Lanka',
      location: 'Sri Lanka',
      date: '2023 — Present',
      desc: 'I work with other students on applications for retail and animal care.',
      achievements: [
        'Contributed to TileVista, a browser-based 3D showroom connected to point-of-sale inventory.',
        'Worked on VetiPlus, linking veterinary and grooming appointments with pet records and payments.',
        'Built campus management portals with relational databases and role-based permissions.'
      ]
    },
    {
      role: 'Teaching & Mentorship',
      organization: 'Sasnaka Sansada Foundation',
      location: 'Sri Lanka',
      date: '2020 — 2023',
      desc: 'Mentored and tutored high school students in mathematics and problem solving across multiple regional schools.',
      achievements: [
        'Mentored 50+ students in STEM subjects and advanced mathematics problem solving',
        'Authored modular conceptual worksheets and conducted collaborative review sessions',
        'Developed exceptional communication, leadership, and analytical breakdown skills'
      ]
    }
  ]

  return (
    <section id="timeline" className="section" aria-label="Professional Experience">
      <div className="container">
        <h2>Experience<span>.</span></h2>

        <div>
          <div className="timeline-stream">
            {experiences.map((exp, idx) => (
              <div key={idx} className="timeline-entry">
                <span className="timeline-dot" aria-hidden="true" />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span className="timeline-date-pill">{exp.date}</span>
                  {exp.location && (
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-faint)', fontWeight: 500 }}>
                      {exp.location}
                    </span>
                  )}
                </div>
                <h3 className="timeline-role">{exp.role}</h3>
                <div className="timeline-organization">{exp.organization}</div>
                <p className="timeline-desc">{exp.desc}</p>
                <details><summary>Responsibilities</summary><ul>
                  {exp.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul></details>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
