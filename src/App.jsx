import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Details from "./pages/Details.jsx";
import Education from "./pages/Education.jsx";
import Project from "./pages/Project.jsx";
import Certificate from "./pages/Certificate.jsx";

// App owns the page-level route table. Header/Footer are rendered
// once here so they persist across route changes, while <Routes>
// swaps out only the page content.
function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details" element={<Details />} />
          <Route path="/education" element={<Education />} />
          <Route path="/project" element={<Project />} />
          <Route path="/certificate" element={<Certificate />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

// Small inline fallback for unmatched routes — kept local since it
// isn't reused anywhere else in the app.
function NotFound() {
  return (
    <section className="section not-found">
      <p className="eyebrow">FIG. 00 / ERROR</p>
      <h1>Page not found</h1>
      <p>The route you followed doesn't lead anywhere on this sheet.</p>
    </section>
  );
}

export default App;
