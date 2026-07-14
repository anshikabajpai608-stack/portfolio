import React from "react";
import { education } from "../data/profile.js";

// Education history rendered as an ordered timeline — order carries
// real meaning here (chronological), so numbering is appropriate.
function Education() {
  return (
    <section className="section education" aria-labelledby="education-heading">
      <p className="eyebrow">FIG. 04 / EDUCATION</p>
      <h1 id="education-heading">Education</h1>

      <ol className="timeline">
        {education.map((entry, index) => (
          <li key={entry.id} className="timeline__item">
            <span className="timeline__index">{String(index + 1).padStart(2, "0")}</span>
            <div className="timeline__content">
              <p className="timeline__period">{entry.period}</p>
              <h2 className="timeline__title">{entry.school}</h2>
              <p className="timeline__credential">{entry.credential}</p>
              <p className="timeline__detail">{entry.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Education;
