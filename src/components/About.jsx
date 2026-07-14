import React from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile.js";

// Introductory section used on the Home page. Kept as its own
// component so it can be reused or reordered independently of Home.
function About() {
  return (
    <section className="section about" aria-labelledby="about-heading">
      <p className="eyebrow">FIG. 01 / OVERVIEW</p>
      <h1 id="about-heading" className="about__name">
        {profile.name}
      </h1>
      <p className="about__role">{profile.role}</p>
      <p className="about__tagline">{profile.tagline}</p>
      <p className="about__summary">{profile.summary}</p>
      <div className="about__actions">
        <Link to="/project" className="button button--primary">
          View projects
        </Link>
        <Link to="/details" className="button button--ghost">
          Full details
        </Link>
      </div>
    </section>
  );
}

export default About;
