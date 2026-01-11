import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "../styles/header.css";

function Header({ user, setUser }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Load user from localStorage once (on refresh)
  useEffect(() => {
    if (!user) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, [user, setUser]);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="app-header">
      <div className="header-inner">

        <div className="logo">
          Job<span>Mapper</span>
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/courses">Courses</Link>

          {!user ? (
            <>
              <Link to="/register" className="header-btn">Register</Link>
              <Link to="/login" className="header-btn outline">Login</Link>
            </>
          ) : (
            <div className="profile-wrapper" ref={dropdownRef}>
              <div
                className="profile-circle"
                onClick={() => setOpen(!open)}
              >
                {user.profileImage ? (
                  <img
                    src={`data:image/jpeg;base64,${user.profileImage}`}
                    alt="Profile"
                  />
                ) : (
                  <span>
                    {(user.fullName || user.email)
                      .charAt(0)
                      .toUpperCase()}
                  </span>
                )}
              </div>

              {open && (
                <div className="profile-dropdown fade-in">
                  <p className="profile-name">
                    {user.fullName || user.email}
                  </p>

                  <button className="dropdown-item">
                    👤 Profile
                  </button>

                  <button
                    className="dropdown-item logout"
                    onClick={handleLogout}
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>

      </div>
    </header>
  );
}

export default Header;
