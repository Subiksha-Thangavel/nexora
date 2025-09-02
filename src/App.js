import React, { useState } from "react";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import SuccessPage from "./pages/SuccessPage";
import OverviewPage from "./pages/dashboard/OverviewPage";
import ManagementPage from "./pages/dashboard/ManagementPage";
import TeachersPage from "./pages/dashboard/TeachersPage";
import AnalyticsPage from "./pages/dashboard/AnalyticsPage";

function App() {
  const [currentPage, setCurrentPage] = useState("login"); // login, signup, success, dashboard
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview"); // overview, management, teachers, analytics

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentPage("success");
  };

  const handleSignupSuccess = (user) => {
    setCurrentUser(user);
    setCurrentPage("success");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage("login");
  };

  const handleContinueToDashboard = () => {
    setCurrentPage("dashboard");
    setActiveTab("overview");
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "login":
        return (
          <LoginPage 
            onLogin={handleLogin}
            onSwitchToSignup={() => setCurrentPage("signup")}
          />
        );
      case "signup":
        return (
          <SignupPage 
            onSignupSuccess={handleSignupSuccess}
            onSwitchToLogin={() => setCurrentPage("login")}
          />
        );
      case "success":
        return (
          <SuccessPage 
            user={currentUser}
            onLogout={handleLogout}
            onContinue={handleContinueToDashboard}
          />
        );
      case "dashboard":
        return (
          <div>
            {/* Top Header */}
            <div style={{
              backgroundColor: "#1e40af",
              padding: "1rem",
              color: "white",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              flexWrap: "wrap",
              gap: "1rem"
            }}>
              <div style={{ display: "flex", alignItems: "center", minWidth: "0", flex: "1" }}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#3b82f6",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "1rem",
                  flexShrink: 0
                }}>
                  <span style={{ color: "white", fontSize: "18px", fontWeight: "bold" }}>
                    {currentUser?.fullName?.[0] || currentUser?.username?.[0] || "A"}
                  </span>
                </div>
                <div style={{ minWidth: "0", flex: "1" }}>
                  <h1 style={{ margin: 0, fontSize: "18px", fontWeight: "600" }}>Admin User</h1>
                  <p style={{ 
                    margin: 0, 
                    fontSize: "14px", 
                    opacity: 0.9,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  }}>
                    {currentUser?.fullName || "Administrator"} • {currentUser?.email || "admin@college.edu"}
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexShrink: 0 }}>
                <button style={{
                  backgroundColor: "transparent",
                  border: "none",
                  color: "white",
                  padding: "0.5rem",
                  cursor: "pointer",
                  fontSize: "18px",
                  borderRadius: "4px",
                  transition: "background-color 0.2s"
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = "rgba(255,255,255,0.1)"}
                onMouseOut={(e) => e.target.style.backgroundColor = "transparent"}
                >
                  ⚙️
                </button>
                <button
                  onClick={handleLogout}
                  style={{
                    backgroundColor: "transparent",
                    border: "none",
                    color: "white",
                    padding: "0.5rem",
                    cursor: "pointer",
                    fontSize: "18px",
                    borderRadius: "4px",
                    transition: "background-color 0.2s"
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = "rgba(255,255,255,0.1)"}
                  onMouseOut={(e) => e.target.style.backgroundColor = "transparent"}
                >
                  →
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div style={{
              backgroundColor: "white",
              borderBottom: "1px solid #e5e7eb",
              padding: "0 1rem",
              overflowX: "auto"
            }}>
              <div style={{ 
                display: "flex", 
                gap: "0",
                minWidth: "max-content"
              }}>
                {[
                  { id: "overview", label: "Overview" },
                  { id: "management", label: "Management" },
                  { id: "teachers", label: "Teachers" },
                  { id: "analytics", label: "Analytics" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      padding: "1rem 1.5rem",
                      border: "none",
                      backgroundColor: "transparent",
                      color: activeTab === tab.id ? "#1e40af" : "#6b7280",
                      cursor: "pointer",
                      fontSize: "14px",
                      fontWeight: "500",
                      borderBottom: activeTab === tab.id ? "2px solid #1e40af" : "2px solid transparent",
                      transition: "all 0.2s",
                      position: "relative",
                      whiteSpace: "nowrap",
                      minWidth: "120px"
                    }}
                    onMouseOver={(e) => {
                      if (activeTab !== tab.id) {
                        e.target.style.color = "#374151";
                        e.target.style.backgroundColor = "#f9fafb";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (activeTab !== tab.id) {
                        e.target.style.color = "#6b7280";
                        e.target.style.backgroundColor = "transparent";
                      }
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Page Content */}
            <div>
              {activeTab === "overview" && <OverviewPage />}
              {activeTab === "management" && <ManagementPage />}
              {activeTab === "teachers" && <TeachersPage />}
              {activeTab === "analytics" && <AnalyticsPage />}
            </div>
          </div>
        );
      default:
        return <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage("signup")} />;
    }
  };

  return (
    <div>
      {renderCurrentPage()}
    </div>
  );
}

export default App;
