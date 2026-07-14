import React from "react";
import About from "../components/About.jsx";
import SkillSet from "../components/SkillSet.jsx";

// Landing page. Composes the About and SkillSet components rather
// than duplicating their markup, so each stays a single source of truth.
function Home() {
  return (
    <>
      <About />
      <SkillSet />
    </>
  );
}

export default Home;
