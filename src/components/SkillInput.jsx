import { useState } from "react";
import "../styles/skill-input.css";

function SkillInput({ setResults }) {
  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState([]);

  // Add skill manually
  const addSkill = () => {
    if (skill.trim() === "") return;

    const formatted = skill.trim().toLowerCase();
    const lowerCaseSkills = skills.map((s) => s.toLowerCase());

    if (!lowerCaseSkills.includes(formatted)) {
      setSkills([...skills, formatted]);
    }

    setSkill("");
  };

  // Remove a single skill
  const removeSkill = (name) => {
    setSkills(skills.filter((s) => s !== name));
  };

  // CLEAR ALL skills
  const clearSkills = () => {
    setSkills([]);
    setSkill("");
    setResults([]);
  };

  // 📄 Upload resume → backend → extract skills → add to skill list
  const handleResumeUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("https://skillmapper-backend-9fsg.onrender.com/api/resume/upload", {
      method: "POST",
      body: formData,
    });

    const extractedSkills = await res.json();

    if (Array.isArray(extractedSkills)) {
      let newSkills = [...skills];

      extractedSkills.forEach((sk) => {
        const skillLower = sk.toLowerCase();
        if (!newSkills.includes(skillLower)) {
          newSkills.push(skillLower);
        }
      });

      setSkills(newSkills);
    }
  };

  // Fetch job recommendations
  const submitSkills = async () => {
    if (skills.length === 0) {
      alert("Enter at least one skill!");
      return;
    }
    setSkills(skills);
    const response = await fetch("https://skillmapper-backend-9fsg.onrender.com/api/skills/match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills }),
    });

    const data = await response.json();
    setResults(data);
  };

  return (
    <div className="skill-box fade-in">

      {/* Text input + Add button */}
      <div className="input-row">
        <input
          className="skill-input"
          type="text"
          placeholder="Type a skill (e.g., Java)"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addSkill()}
        />
        <button className="add-btn" onClick={addSkill}>Add</button>
      </div>

      {/* 📄 Resume Upload */}
      <div className="resume-upload-row">
        <label className="resume-upload-btn">
          🗂️ Upload Resume
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleResumeUpload}
            style={{ display: "none" }}
          />
        </label>
      </div>

      {/* Skill chips */}
      <div className="skill-list">
        {skills.map((s, index) => (
          <span key={index} className="skill-chip fade-in">
            {s}
            <button onClick={() => removeSkill(s)}>×</button>
          </span>
        ))}
      </div>

      {/* Submit Button */}
      <button className="submit-btn" onClick={submitSkills}>
        Get Job Recommendations 🚀
      </button>

      {/* Clear Button (only visible when skills exist) */}
      {skills.length > 0 && (
        <button className="clear-btn" onClick={clearSkills}>
          Clear All Skills ❌
        </button>
      )}
    </div>
  );
}

export default SkillInput;
