import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/results.css";

function Results({ results }) {

  const [showDropdown, setShowDropdown] = useState(false);
  const [sortedResults, setSortedResults] = useState(results);

  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    setSortedResults(results);
  }, [results]);

  // 🔹 CLOSE DROPDOWN WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const sortAscending = () => {
    setSortedResults([...sortedResults].sort((a, b) => a.score - b.score));
    setShowDropdown(false);
  };

  const sortDescending = () => {
    setSortedResults([...sortedResults].sort((a, b) => b.score - a.score));
    setShowDropdown(false);
  };

  const roleIcons = {
    "Backend Developer": "🖥️",
    "Frontend Developer": "🎨",
    "Full Stack Developer": "⚙️",
    "Data Analyst": "📊",
    "QA Engineer": "🔍"
  };

  if (!sortedResults || sortedResults.length === 0) return null;

  return (
    <div className="results-container fade-in">

      {/* SORT ONLY (CITY REMOVED) */}
      <div className="sorting-row">

        <div className="dropdown-container" ref={dropdownRef}>
          <button
            className="sort-btn"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            Sort by Score ▼
          </button>

          {showDropdown && (
            <div className="dropdown-menu fade-in">
              <div className="dropdown-item" onClick={sortAscending}>
                Ascending ↑
              </div>
              <div className="dropdown-item" onClick={sortDescending}>
                Descending ↓
              </div>
            </div>
          )}
        </div>

      </div>

      {/* JOB ROLE RESULTS */}
      <h3 className="results-title">Recommended Job Roles</h3>

      <div className="results-list">
        {sortedResults.map((item, index) => (
          <div key={index} className="result-card fade-in">

            <span className="role-name">
              {roleIcons[item.role] || "💼"} {item.role}
            </span>

            <div className="required-skills">
              <strong>Required Skills:</strong>
              <div className="pill-container">
                {item.requiredSkills.map((s, i) => (
                  <span key={i} className="pill pill-required">{s}</span>
                ))}
              </div>
            </div>

            <div className="matched-skills">
              <strong>Matched Skills:</strong>
              <div className="pill-container">
                {item.matchedSkills.map((s, i) => (
                  <span key={i} className="pill pill-match">{s}</span>
                ))}
              </div>
            </div>

            <div className="missing-skills">
              <strong>Missing Skills:</strong>
              <div className="pill-container">
                {item.missingSkills.map((s, i) => (
                  <span key={i} className="pill pill-missing">{s}</span>
                ))}
              </div>
            </div>

            <div className="score">
              Match Score: {(item.score * 100).toFixed(0)}%
            </div>
          </div>
        ))}
      </div>

      <div className="buttons">

        {/* 🔵 VIEW REAL JOBS */}
        <button
          className="find-jobs-btn"
          onClick={() =>
            navigate("/jobs", {
              state: {
                roles: sortedResults.map(r => r.role),
                city: "All"   // default, handled in JobsPage
              }
            })
          }
        >
          🔍 View Real Jobs
        </button>

        {/* 📘 VIEW COURSES */}
        <button
          className="view-courses-btn"
          onClick={() => {
            const skills = Array.from(
              new Set(sortedResults.flatMap(r => r.matchedSkills || []))
            );
            navigate("/courses", { state: { skills } });
          }}
        >
          📘 View Recommended Courses
        </button>

      </div>
    </div>
  );
}

export default Results;
