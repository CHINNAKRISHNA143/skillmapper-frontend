import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);                         // ✅ now defined
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", fullName);
    formData.append("email", email);
    formData.append("password", password);

    if (profileImage) {
      formData.append("image", profileImage);        // ✅ no error now
    }

    try {
      setLoading(true);

      const res = await fetch("https://skillmapper-backend-9fsg.onrender.com/api/auth/register", {
        method: "POST",
        body: formData
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg);
      }

      alert("Registration successful");
      navigate("/login");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="auth-container fade-in">
      <h2 className="auth-title">Create Your Account</h2>

      <div className="profile-upload">
        <div className="profile-preview">
          {preview ? <img src={preview} alt="preview" /> : <span>👤</span>}
        </div>

        <label className="upload-btn">
          Upload Photo (Optional)
          <input type="file" hidden accept="image/*" onChange={handleImageChange} />
        </label>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input placeholder="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />

        {error && <p className="auth-error">{error}</p>}

        <button className="auth-btn" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}

export default Register;
