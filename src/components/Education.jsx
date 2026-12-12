export default function Education() {
  const courses = [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (OOP)',
    'Database Management Systems (DBMS)',
    'Full-Stack Web Architecture',
    'Software Engineering Principles',
    'Computer Systems & Architecture',
    'Operating Systems & Networks'
  ]

  return (
    <section id="education" className="section" aria-label="Academic Education">
      <div className="container">
        <h2>Education<span>.</span></h2>

        <div className="timeline-entry">
          <span className="timeline-date-pill">December 2023 — Expected December 2027</span>
          <h3>Bachelor of Science (Hons), Computer Science</h3>
          <p>Uva Wellassa University of Sri Lanka</p>
          <article id="research">
            <div className="research-heading">
              <span>Research project</span>
              <span className="research-status">Ongoing</span>
            </div>
            <h3>Risk-Based Prioritization of Vulnerable Dependencies in Rust Projects Using Dependency Graphs and Static-Dynamic Analysis</h3>
            <p>Which vulnerable dependencies should a Rust developer address first, and why? I’m studying how to explain those priorities using dependency graphs, static analysis and dynamic analysis. I’m also investigating how large language models can help locate vulnerable functions.</p>
            <p>I’m designing comparative experiments to evaluate the risk rankings and the evidence that a project’s code can reach a vulnerable function.</p>
          </article>
          <h4>Coursework</h4>
          <div className="project-tags-list">
            {courses.map(course => <span key={course}>{course}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
