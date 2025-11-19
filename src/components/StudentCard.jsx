import React from "react";

export default function StudentCard({ name, rollNumber, course, email, skills = [], isActive }) {
  return (
    <article className="card">
      <div className="card-header">
        <h3>{name}</h3>
        <span className={`badge ${isActive ? "active" : "inactive"}`}>
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="card-body">
        <p><strong>Roll:</strong> {rollNumber}</p>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></p>

        <div className="skills">
          {(skills.length > 0) ? skills.map((s, i) => (
            <span key={i} className="skill">{s}</span>
          )) : <span className="no-skill">No skills listed</span>}
        </div>
      </div>
    </article>
  );
}
