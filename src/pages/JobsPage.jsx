import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import "../styles/jobsPage.css";

function JobsPage() {
  const location = useLocation();
  const { roles = [], city = "All" } = location.state || {};

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  // Pagination
  const [page, setPage] = useState(1);
  const totalPages = 4; // backend supports 4 pages

  // City filter
  const [selectedCity, setSelectedCity] = useState(city);

  // Refs for controlled scrolling
  const jobsGridRef = useRef(null);
  const prevPageRef = useRef(page);

  const fetchJobs = async (pageNo = 1) => {
    setLoading(true);
    try {
      const res = await fetch("https://skillmapper-backend-9fsg.onrender.com/api/jobs/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roles,
          city: selectedCity,
          page: pageNo,
          numPages: 1
        })
      });

      const data = await res.json();
      setJobs(data.data || []);
    } catch (err) {
      console.error(err);
      setJobs([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs(page);

    // ✅ Scroll ONLY when page changes (pagination)
    if (prevPageRef.current !== page && jobsGridRef.current) {
      jobsGridRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    prevPageRef.current = page;
  }, [page, selectedCity]);

  return (
    <div className="jobs-layout">

      {/* HEADER */}
      <div className="jobs-header">
        <h1 className="jobs-title">Recommended Jobs Based on Your Skills</h1>

        <p className="jobs-subtitle">
          Roles: <span>{roles.join(", ")}</span> | City:{" "}
          <span>{selectedCity}</span>
        </p>
      </div>

      {/* CITY FILTER */}
      <div className="jobs-filter-bar">
        <label className="city-label">City:</label>

        <select
          className="city-select"
          value={selectedCity}
          onChange={(e) => {
            setSelectedCity(e.target.value);
            setPage(1); // reset pagination, NO scroll jump
          }}
        >
          {[
            "All",
            "Bangalore",
            "Hyderabad",
            "Chennai",
            "Pune",
            "Mumbai",
            "Delhi",
            "Kolkata"
          ].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* JOBS GRID */}
      {loading ? (
        <p className="loading-text">Fetching jobs… ⏳</p>
      ) : (
        <div className="jobs-grid" ref={jobsGridRef}>
          {jobs.map((job, index) => (
            <div className="job-card" key={index}>

              {/* TOP */}
              <div className="job-card-top">
                {job.employer_logo ? (
                  <img
                    src={job.employer_logo}
                    alt="logo"
                    className="company-logo"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                ) : (
                  <div className="company-logo placeholder">🏢</div>
                )}

                <div>
                  <h3 className="job-title">
                    {job.job_title || "Job Title"}
                  </h3>

                  <p className="company-name">
                    {job.employer_name || "Company"}
                  </p>
                </div>
              </div>

              {/* META INFO */}
              <div className="job-meta-extended">
                <span className="meta-item location">
                  {job.job_city || "Location N/A"}
                </span>

                <span className="meta-item">
                  🧑‍💼 {job.job_employment_type || "Full-time"}
                </span>

                <span className="meta-item">
                  🕒 {job.job_posted_at || "Recently"}
                </span>

                <span className="meta-item">
                  💰 Not disclosed
                </span>
              </div>

              {/* APPLY */}
              <a
                href={job.job_apply_link || job.redirect_url}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-btn"
              >
                Apply Now →
              </a>

            </div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <div className="pagination-container">

        {Array.from({ length: totalPages }).map((_, i) => {
          const pageNum = i + 1;
          return (
            <button
              key={pageNum}
              className={`page-btn ${page === pageNum ? "active-page" : ""}`}
              onClick={() => setPage(pageNum)}
              disabled={page === pageNum}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          className="page-btn next-btn"
          onClick={() => setPage(prev => prev + 1)}
          disabled={page === totalPages}
        >
          Next →
        </button>

      </div>

    </div>
  );
}

export default JobsPage;
