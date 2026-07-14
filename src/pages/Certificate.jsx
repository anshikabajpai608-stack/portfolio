import React from "react";
import { certificates } from "../data/profile.js";

// Certificates listed newest-first as a simple ledger — each row is
// a self-contained record, so a table fits better than a timeline.
function Certificate() {
  return (
    <section className="section certificate" aria-labelledby="certificate-heading">
      <p className="eyebrow">FIG. 06 / CERTIFICATES</p>
      <h1 id="certificate-heading">Certificates</h1>

      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Certificate</th>
            <th scope="col">Issuer</th>
          </tr>
        </thead>
        <tbody>
          {certificates.map((cert) => (
            <tr key={cert.id}>
              <td>{cert.year}</td>
              <td>{cert.title}</td>
              <td>{cert.issuer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Certificate;
