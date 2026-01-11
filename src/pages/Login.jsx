import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Login({ setUser }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("https://skillmapper-backend-9fsg.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password
        })
      });

      const data = await res.json();
      console.log("Login response:", data);

      // ✅ CHECK RESPONSE MESSAGE
      if (!res.ok || data.message !== "Login successful") {
        throw new Error(data.message || "Invalid email or password");
      }

      // 🔥 USER OBJECT
      const userObj = {
        email: data.email,
        fullName: data.fullName,
        profileImage: data.profileImage
      };

      // 🔥 STORE + UPDATE STATE
      localStorage.setItem("user", JSON.stringify(userObj));
      setUser(userObj);

      alert("Login successful ✅");
      navigate("/");

    } catch (err) {
      setError(err.message || "Invalid email or password");
    }
  };

  return (
    <div className="auth-container fade-in">
      <h2 className="auth-title">Welcome Back</h2>
      <p className="auth-subtitle">Login to your account</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-btn">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
