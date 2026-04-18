import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import Profile from "./components/Profile";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import profileData from "./data/profileData";

function App() {
  
  const [user, setUser] = useState(profileData);
  const [isDarkMode, setIsDarkMode] = useState(false);

  
  const handleNameChange = (e) => {
    setUser({ ...user, name: e.target.value });
  };

  
  const handleRoleChange = (e) => {
    setUser({ ...user, role: e.target.value });
  };

  return (
    <div className={isDarkMode ? "bg-dark text-light" : "bg-light text-dark"} style={{ minHeight: "100vh", transition: "all 0.3s" }}>
      <div className="container py-4">
        
        
        <div className="card p-3 mb-4 shadow-sm no-print">
          <h5>Resume Controls & Live Edit</h5>
          <div className="row g-3">
            <div className="col-md-4">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Edit Name" 
                value={user.name} 
                onChange={handleNameChange} 
              />
            </div>
            <div className="col-md-4">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Edit Role" 
                value={user.role} 
                onChange={handleRoleChange} 
              />
            </div>
            <div className="col-md-4 d-flex gap-2">
              <button 
                className={`btn ${isDarkMode ? "btn-outline-light" : "btn-outline-dark"} w-100`}
                onClick={() => setIsDarkMode(!isDarkMode)}
              >
                {isDarkMode ? "Light Mode" : "Dark Mode"}
              </button>
              <button className="btn btn-success w-100" onClick={() => window.print()}>
                Download PDF
              </button>
            </div>
          </div>
          <small className="text-muted mt-2">Note: Changes are live but will reset on page refresh.</small>
        </div>

        
        <div className="shadow-lg">
          
          <Header name={user.name} role={user.role} />

          <div className="row g-0 bg-white text-dark">
            
            <div className="col-md-4 border-end">
              <Profile email={user.email} />
              <Skills skills={user.skills} />
            </div>

            
            <div className="col-md-8">
              <Experience experience={user.experience} />
              <Education education={user.education} />
            </div>
          </div>
        </div>
        
      </div>

      
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background-color: white !important; color: black !important; }
        }
      `}</style>
    </div>
  );
}

export default App;