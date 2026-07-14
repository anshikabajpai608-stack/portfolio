import React from "react";
import { skills } from "../data/profile.js";

// Renders the skill list as horizontal "readout" bars. Takes an
// optional prop so it can be reused with a filtered/custom list
// elsewhere, but defaults to the full skill set from data/profile.js.
function SkillSet({ items = skills }) {
  return (
    <section className="section skillset" aria-labelledby="skillset-heading">
      <p className="eyebrow">FIG. 02 / CAPABILITIES</p>
      <h2 id="skillset-heading">Skill set</h2>
      <ul className="skillset__list">
        {items.map((skill) => (
          <li key={skill.name} className="skillset__item">
            <div className="skillset__label">
              <span>{skill.name}</span>
              <span className="skillset__value">{skill.level}%</span>
            </div>
            <div
              className="skillset__track"
              role="progressbar"
              aria-label={skill.name}
              aria-valuenow={skill.level}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="skillset__fill" style={{ width: `${skill.level}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default SkillSet;
