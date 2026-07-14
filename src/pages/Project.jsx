import React from "react";
import { projects } from "../data/profile.js";

// Project showcase, laid out as a grid of "spec cards" — each one
// labeled like a drawing sheet (P-01, P-02...) rather than a plain list.
function Project() {
  return (
    <section className="section project" aria-labelledby="project-heading">
      <p className="eyebrow">FIG. 05 / PROJECTS</p>
      <h1 id="project-heading">Projects</h1>

      <div className="project__grid">
        {projects.map((item) => (
          <article key={item.id} className="project-card">
            <p className="project-card__code">{item.code}</p>
            <h2 className="project-card__title">{item.title}</h2>
            <p className="project-card__description">{item.description}</p>
            <ul className="project-card__stack">
              {item.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <a href={item.link} className="project-card__link">
              View project &rarr;
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Project;
