import Image from "next/image";
import { person } from "@/data/portfolio";
import { Icon } from "./icon";

function Orbit() {
  return <svg className="orbit" viewBox="0 0 500 500" fill="none" aria-hidden="true">
    <circle cx="250" cy="250" r="208" stroke="#9effe3" strokeOpacity=".35"/>
    <circle cx="250" cy="250" r="229" stroke="#88ebff" strokeOpacity=".55" strokeDasharray="1 7"/>
    <circle cx="250" cy="250" r="247" stroke="#6edfff" strokeOpacity=".13"/>
    <g className="satellites">
      <circle cx="42" cy="250" r="4" fill="#7bffd4"/>
      <circle cx="460" cy="159" r="5" fill="#ffc476"/>
      <circle cx="364" cy="425" r="3" fill="white"/>
      <path fill="#ffd48a" d="M100 55Q102 74 119 76Q102 78 100 97Q98 78 81 76Q98 74 100 55"/>
    </g>
  </svg>;
}

export function Hero() {
  return <section className="intro" aria-labelledby="hero-title">
    <div className="starlight" aria-hidden="true">
      {[0, 1, 2].map(layer => (
        <svg key={layer} width="100%" height="100%">
          {Array.from({length: 26}, (_, i) => (
            <circle key={i} cx={`${(i * 37 + layer * 17 + 1) % 100}%`}
              cy={`${(i * i * 11 + 29 * i + layer * 39 + 7) % 100}%`}
              r={i % 6 === 0 ? 1.6 : 0.85}/>
          ))}
        </svg>
      ))}
    </div>
    <div className="mesh" aria-hidden="true"/>
    <div className="shell hero">
      <div className="hero-copy">
        <p className="role">Software Engineer</p>
        <h1 id="hero-title"><span>Ashish</span> <span>Kumar <em>Sahu.</em></span></h1>
        <p className="hero-description">I build full-stack applications and explore distributed systems. I’m a final-year CSE student at <strong>IIIT Bhubaneswar</strong>.</p>
        <div className="hero-actions">
          <a className="button primary" href="#work"><span>View projects</span><Icon name="down"/></a>
          <a className="button secondary" href={person.resume} download><span>Résumé</span><Icon name="download"/></a>
        </div>
        <div className="hero-socials">
          <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={21}/></a>
          <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={21}/></a>
          <a href={`mailto:${person.email}`} aria-label="Email Ashish"><Icon name="mail" size={21}/></a>
          <span><Icon name="pin" size={16}/>{person.location}</span>
        </div>
      </div>
      <div className="portrait">
        <Orbit/>
        <div className="portrait-disc"><Image src="/ashish-portrait.webp" alt="Ashish Kumar Sahu" width={797} height={800} preload sizes="(max-width: 760px) 64vw, 410px"/></div>
      </div>
    </div>
  </section>;
}
