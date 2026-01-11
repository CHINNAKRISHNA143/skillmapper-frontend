import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../styles/courses.css";

function CoursesPage() {

  const { state } = useLocation();
  const skills = state?.skills || []; // 🔥 skills passed from Results.jsx

  const [courses, setCourses] = useState({});
  const [loading, setLoading] = useState(true);

  // Fetch recommended courses
  const fetchCourses = async () => {
    try {
      setLoading(true);

      const response = await fetch("https://skillmapper-backend-9fsg.onrender.com/api/courses/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skills }), // send selected skills
      });

      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error("Failed to load courses:", error);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (skills.length > 0) {
      fetchCourses();
    }
  }, [skills]);

  return (
    <div className="courses-container fade-in">
      <h2 className="courses-title">📘 Recommended Courses</h2>

      {loading ? (
        <p className="loading">Fetching best courses for you… ⏳</p>
      ) : (
        <div>
          {skills.map((skill) => (
            <div key={skill} className="skill-section">
              <h3 className="skill-name">⭐ {skill.toLowerCase()}</h3>

              <div className="course-list">
                {/* If no courses available */}
                {!courses[skill] || courses[skill].length === 0 ? (
                  <p className="no-courses">No courses found for this skill.</p>
                ) : (
                  courses[skill].map((course, index) => (
                    <div key={index} className="course-card fade-in">
                      <h4 className="course-title">{course.title}</h4>

                      <p className="course-detail">⏳ Duration: {course.duration}</p>
                      <p className="course-detail">🎯 Level: {course.level}</p>
                      <p className="course-detail">📌 Platform: {course.source}</p>

                      <a
                        href={course.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="course-btn"
                      >
                        ▶ Watch Course
                      </a>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CoursesPage;
