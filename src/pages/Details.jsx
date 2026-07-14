import React from "react";
import { profile, skills } from "../data/profile.js";

// Expanded profile page — the "spec sheet" for the person behind
// the portfolio: contact info, summary, and a compact skills table.
function Details() {
  return (
    <section className="section details" aria-labelledby="details-heading">
      <p className="eyebrow">FIG. 03 / DETAILS</p>
      <h1 id="details-heading">Details</h1>
      <p className="details__summary">{profile.summary}</p>

      <dl className="spec-list">
        <div className="spec-list__row">
          <dt>Role</dt>
          <dd>{profile.role}</dd>
        </div>
        <div className="spec-list__row">
          <dt>Location</dt>
          <dd>{profile.location}</dd>
        </div>
        <div className="spec-list__row">
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </dd>
        </div>
      </dl>

      <h2 className="details__subheading">Skills at a glance</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Skill</th>
            <th scope="col">Proficiency</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill.name}>
              <td>{skill.name}</td>
              <td>{skill.level}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Details;
