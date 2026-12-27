"use client";
import { useRef } from "react";
import type { Project } from "@/data/portfolio";
import { Icon } from "./icon";
export function ProjectDetail({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button className="text-button" type="button" onClick={() => dialog.current?.showModal()}>Project details <Icon name="arrow" size={16}/></button>
    <dialog ref={dialog} className="detail-dialog" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }} aria-label={`${project.name} project details`}>
      <div className="dialog-content">
        <button type="button" className="dialog-close" aria-label="Close project details" onClick={() => dialog.current?.close()}><Icon name="close"/></button>
        <p className="eyebrow">{project.category} · {project.date}</p><h2>{project.name}</h2><p>{project.description}</p>
        <h3>The problem</h3><p>{project.problem}</p>
        <h3>Engineering decisions</h3><ul>{project.decisions.map(d => <li key={d}>{d}</li>)}</ul>
        <h3>Key features</h3><ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul>
        <h3>Technology</h3><div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
        {(project.repo || project.demo) && <div className="dialog-links">
          {project.repo && <a href={project.repo} target="_blank" rel="noreferrer"><Icon name="github"/> Repository</a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><Icon name="external"/> Live demo</a>}
        </div>}
      </div>
    </dialog>
  </>;
}
