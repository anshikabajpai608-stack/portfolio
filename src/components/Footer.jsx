import React from "react";
import { profile } from "../data/profile.js";

// Static footer shared across every route. Pulls the year at
// render time so it never needs manual updates.
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__meta">
          <span className="eyebrow">REV. {year}</span>
        </p>
        <p className="site-footer__contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span aria-hidden="true"> · </span>
          <span>{profile.location}</span>
        </p>
        <p className="site-footer__note">
          Built with React &amp; React Router. &copy; {year} {profile.name}.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
