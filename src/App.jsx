import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import SkillInput from "./components/SkillInput";
import Results from "./components/Results";
import CoursesPage from "./pages/CoursesPage";
import JobsPage from "./pages/JobsPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";


import "./styles/app.css";

/* 🔹 Wrapper to control white container vs full width */
function AppLayout({ children }) {
  const location = useLocation();

  // Pages that must be FULL WIDTH (NO white box)
  const fullWidthPages = ["/jobs","/register","/login"];
  const isFullWidth = fullWidthPages.includes(location.pathname);

  if (isFullWidth) {
    return <>{children}</>; // ✅ no app-container
  }

  return (
    <div className="app-container fade-in">
      {children}
    </div>
  );
}

function App() {
  const [results, setResults] = useState([]);
  const [userSkills, setUserSkills] = useState([]);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  return (
    <Router>
      {/* 🔹 FLEX WRAPPER FOR FOOTER FIX */}
      <div className="app-wrapper">

        <Header user={user} setUser={setUser}/>

        {/* MAIN CONTENT */}
        <main className="app-main">
          <AppLayout>
            <Routes>

              {/* HOME */}
              <Route
                path="/"
                element={
                  <>
                    <SkillInput
                      setResults={setResults}
                      setSkills={setUserSkills}
                    />
                    <Results
                      results={results}
                      userSkills={userSkills}
                    />
                  </>
                }
              />

              {/* COURSES */}
              <Route
                path="/courses"
                element={<CoursesPage skills={userSkills} />}
              />

              {/* JOBS — FULL WIDTH */}
              <Route
                path="/jobs"
                element={<JobsPage />}
              />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login setUser={setUser} />} />

            </Routes>
          </AppLayout>
        </main>

        <Footer />

      </div>
    </Router>
  );
}

export default App;
