import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { profile } from "../data/profile.js";

const NAV_LINKS = [
  { to: "/", label: "Overview" },
  { to: "/details", label: "Details" },
  { to: "/project", label: "Projects" },
  { to: "/education", label: "Education" },
  { to: "/certificate", label: "Certificates" },
];

// Site-wide navigation. NavLink applies the "active" class itself
// based on the current route, so no manual active-state tracking
// is needed here.
function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="brand" onClick={() => setIsOpen(false)}>
          <span className="brand__mark">AR</span>
          <span className="brand__name">{profile.name}</span>
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls="primary-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="nav-toggle__bar" />
        </button>

        <nav id="primary-nav" className={`site-nav ${isOpen ? "is-open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
