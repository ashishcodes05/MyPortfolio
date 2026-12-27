import { ResumeButton, ResumeProvider } from "@/components/resume-download";
import { BackToTop } from "@/components/back-to-top";
import { CopyGuard } from "@/components/copy-guard";
import { Motion } from "@/components/motion";
import { Hero } from "@/components/hero";
import { Navigation } from "@/components/navigation";
import { Icon } from "@/components/icon";
import { ProjectPreview } from "@/components/project-preview";
import { ProjectDetail } from "@/components/project-detail";
import { Skills } from "@/components/skills";
import { CodingProfiles } from "@/components/coding-profiles";
import { person, projects } from "@/data/portfolio";

export default function Home() {
  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation/>
    <Motion/>
    <CopyGuard/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "Person", name: person.name,
      sameAs: [person.github, person.linkedin], email: person.email,
    }).replace(/</g, "\u003c") }}/>
    <ResumeProvider>
    <main id="main">
      <Hero/>
      <section id="work" className="section shell work-section" aria-labelledby="work-title">
        <div className="section-heading"><div><p className="eyebrow section-kicker"><span/> Projects</p><h2 id="work-title">Selected work<span className="period">.</span></h2></div><p>From cloud storage and checkout flows to distributed job queues.</p></div>
        <div className="projects">
          {projects.map((project, index) => <article className={`project-row ${index % 2 ? "reverse" : ""}`} key={project.name}>
            <ProjectPreview kind={project.kind}/>
            <div className="project-copy"><p className="eyebrow project-meta"><span>{project.kind === "storage" ? "Featured project" : project.date}</span> / {project.category}</p>
              <h3>{project.name}</h3><p>{project.description}</p>
              <div className="tags">{project.stack.slice(0,4).map(t => <span key={t}>{t}</span>)}</div>
              <div className="project-links"><ProjectDetail project={project}/>
                {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} repository`}><Icon name="github" size={17}/> Code</a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><Icon name="external" size={16}/> Live demo</a>}
              </div>
            </div>
          </article>)}
        </div>
      </section>
      <section id="about" className="section band" aria-labelledby="about-title"><div className="shell about-grid">
        <div><p className="eyebrow section-kicker"><span/> Background</p><h2 id="about-title">About me<span className="period">.</span></h2></div>
        <div className="about-copy"><p>I’m a final-year Computer Science and Engineering student at IIIT Bhubaneswar. I like building a feature end to end, especially when the hard part is hidden behind a simple interface.</p>
          <p>For SwiftStash, that meant deciding who could access a file. For MovTick, it meant keeping a retried payment from creating a duplicate booking. Now I’m studying how a distributed job queue can recover after a failure.</p>
          <div className="education"><span className="eyebrow">Education</span><h3>IIIT Bhubaneswar</h3><p>BTech in Computer Science and Engineering</p><div className="education-meta"><span>Aug 2023 – May 2027</span><span>CGPA 8.7</span></div><p className="coursework">International Institute of Information Technology, Bhubaneswar. Coursework includes algorithms, object-oriented programming, databases, operating systems and computer networks.</p></div>
        </div>
      </div></section>
      <Skills/>
      <CodingProfiles/>
      <section id="contact" className="section contact-section" aria-labelledby="contact-title">
        <div className="shell">
        <p className="eyebrow section-kicker"><span/> Contact</p><h2 id="contact-title">Have a project in mind?<br/><span className="accent">Let’s talk.</span></h2>
        <p>I’d love to hear about software engineering roles, collaborations, or a problem you’re working on.</p>
        <div className="hero-actions"><a className="button primary" href={`mailto:${person.email}`}><span>Email me</span><Icon name="mail"/></a><ResumeButton/></div>
        <div className="contact-links"><a href={`mailto:${person.email}`}>{person.email}</a><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="arrow" size={14}/></a><a href={person.github} target="_blank" rel="noreferrer">GitHub <Icon name="arrow" size={14}/></a></div>
        </div>
      </section>
    </main>
    </ResumeProvider>
    <BackToTop/>
    <footer className="site-footer"><div className="shell footer-inner"><span>© {new Date().getFullYear()} {person.name}</span><a href="#top">Back to top ↑</a></div></footer>
  </div>;
}
