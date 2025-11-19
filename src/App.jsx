import React from "react";
import StudentCard from "./components/StudentCard";
import { activeStudents, alumni } from "./data/students";

function getStats(allStudents) {
  const total = allStudents.length;
  const activeCount = allStudents.filter(s => s.isActive).length;
  const alumniCount = total - activeCount;

  // most common skill
  const freq = {};
  allStudents.forEach(s => {
    (s.skills || []).forEach(skill => {
      const key = skill.trim().toLowerCase();
      freq[key] = (freq[key] || 0) + 1;
    });
  });
  let mostCommonSkill = "—";
  let max = 0;
  for (const k in freq) {
    if (freq[k] > max) {
      max = freq[k];
      mostCommonSkill = k;
    }
  }
  // display skill capitalized
  mostCommonSkill = mostCommonSkill === "—" ? "—" : mostCommonSkill[0].toUpperCase() + mostCommonSkill.slice(1);

  return { total, activeCount, alumniCount, mostCommonSkill };
}

export default function App() {
  const allStudents = [...activeStudents, ...alumni];
  const stats = getStats(allStudents);

  return (
    <div className="container">
      <header className="header">
        <h1>Student Directory 2025</h1>
        <p className="subtitle">Full Stack Development Batch</p>
      </header>

      <section className="stats">
        <h2>Directory Statistics</h2>
        <div className="stats-grid">
          <div><strong>Total students:</strong> {stats.total}</div>
          <div><strong>Active:</strong> {stats.activeCount}</div>
          <div><strong>Alumni:</strong> {stats.alumniCount}</div>
          <div><strong>Most common skill:</strong> {stats.mostCommonSkill}</div>
        </div>
      </section>

      <section>
        <h2>Active Students</h2>
        <div className="grid">
          {activeStudents.map(student => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <section>
        <h2>Alumni</h2>
        <div className="grid">
          {alumni.map(student => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>Institute: Your Institution / Full Stack Course</div>
        <div>Contact: directory@example.com</div>
        <div>© {new Date().getFullYear()} Student Portal</div>
      </footer>
    </div>
  );
}
