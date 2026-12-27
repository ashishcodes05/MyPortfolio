import type { CSSProperties } from "react";
import { FaAws, FaJava } from "react-icons/fa";
import {
  SiBootstrap, SiC, SiCplusplus, SiCss, SiExpress, SiGooglegemini,
  SiHtml5, SiJavascript, SiMongodb, SiMysql, SiNodedotjs, SiReact,
  SiRedis, SiTailwindcss, SiTypescript, SiUbuntu, SiZod,
} from "react-icons/si";
import {
  TbApi, TbAutomation, TbCloud, TbCpu, TbDatabase, TbKey, TbLayout,
  TbMessageChatbot, TbPrompt, TbServer, TbSparkles, TbTerminal2, TbWorld,
} from "react-icons/tb";
import { skills } from "@/data/portfolio";

const marks = {
  "C++": SiCplusplus, Java: FaJava, TypeScript: SiTypescript, JavaScript: SiJavascript, C: SiC,
  "React.js": SiReact, HTML5: SiHtml5, CSS3: SiCss, "Tailwind CSS": SiTailwindcss, Bootstrap: SiBootstrap,
  "Node.js": SiNodedotjs, "Express.js": SiExpress, "REST APIs": TbApi, OAuth: TbKey, Zod: SiZod,
  MongoDB: SiMongodb, MySQL: SiMysql, Redis: SiRedis,
  "AWS S3": FaAws, CloudFront: TbWorld, "Ubuntu Linux": SiUbuntu,
  "Gemini API": SiGooglegemini, "LLM APIs": TbCpu, "Prompt engineering": TbPrompt,
  "AI workflow automation": TbAutomation, ChatGPT: TbMessageChatbot,
};
// Brand hues adjusted for contrast against the dark cards.
const brandColors: Partial<Record<keyof typeof marks, string>> = {
  "C++": "#73baff", Java: "#ff996f", TypeScript: "#65b4ff", JavaScript: "#f7df64", C: "#b2c9e6",
  "React.js": "#65dcff", HTML5: "#ff8866", CSS3: "#76b6ff", "Tailwind CSS": "#45d3ed", Bootstrap: "#bc9aff",
  "Node.js": "#8cdb80", "Express.js": "#e0e8ee", Zod: "#77bbff",
  MongoDB: "#72d790", MySQL: "#65cbed", Redis: "#ff8079",
  "AWS S3": "#ffbc64", CloudFront: "#ffbc64", "Ubuntu Linux": "#ff8964",
  "Gemini API": "#89baff", ChatGPT: "#6de8c8",
};

const categories = {
  Languages: TbTerminal2, Frontend: TbLayout, Backend: TbServer,
  "Databases & caching": TbDatabase, "Cloud & systems": TbCloud, "AI & workflows": TbSparkles,
};

export function Skills() {
  return <section id="skills" className="section shell" aria-labelledby="skills-title">
    <div className="section-heading">
      <div><p className="eyebrow section-kicker"><span/>Toolkit</p>
        <h2 id="skills-title">Technical skills<span className="period">.</span></h2>
      </div>
    </div>
    <div className="toolkit">
      {skills.map(({group, items}) => {
        const Symbol = categories[group];
        return <article key={group} className="skill-group">
          <h3><Symbol aria-hidden="true"/>{group}</h3>
          <ul>{items.map(item => {
            const Mark = marks[item];
            return <li key={item} style={{ "--mark": brandColors[item] } as CSSProperties}><Mark aria-hidden="true"/>{item}</li>;
          })}</ul>
        </article>;
      })}
    </div>
  </section>;
}
