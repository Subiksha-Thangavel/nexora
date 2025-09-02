import React, { useState } from "react";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "analytics", label: "Analytics" },
    { id: "settings", label: "Settings" }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div>
            <h3>Dashboard Overview</h3>
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
              gap: "1rem",
              marginTop: "1rem"
            }}>
              <div style={{
                backgroundColor: "#f8f9fa",
                padding: "1.5rem",
                borderRadius: "8px",
                border: "1px solid #e9ecef"
              }}>
                <h4 style={{ color: "#007bff", margin: "0 0 0.5rem 0" }}>Total Users</h4>
                <p style={{ fontSize: "2rem", margin: 0, fontWeight: "bold" }}>1,234</p>
              </div>
              <div style={{
                backgroundColor: "#f8f9fa",
                padding: "1.5rem",
                borderRadius: "8px",
                border: "1px solid #e9ecef"
              }}>
                <h4 style={{ color: "#28a745", margin: "0 0 0.5rem 0" }}>Active Sessions</h4>
                <p style={{ fontSize: "2rem", margin: 0, fontWeight: "bold" }}>89</p>
              </div>
              <div style={{
                backgroundColor: "#f8f9fa",
                padding: "1.5rem",
                borderRadius: "8px",
                border: "1px solid #e9ecef"
              }}>
                <h4 style={{ color: "#ffc107", margin: "0 0 0.5rem 0" }}>Revenue</h4>
                <p style={{ fontSize: "2rem", margin: 0, fontWeight: "bold" }}>$12,345</p>
              </div>
            </div>
          </div>
        );
      case "analytics":
        return (
          <div>
            <h3>Analytics</h3>
            <p>Analytics data and charts would be displayed here.</p>
            <div style={{
              backgroundColor: "#f8f9fa",
              padding: "2rem",
              borderRadius: "8px",
              textAlign: "center",
              border: "1px solid #e9ecef"
            }}>
              <p style={{ color: "#6c757d" }}>📊 Analytics Dashboard Coming Soon</p>
            </div>
          </div>
        );
      case "settings":
        return (
          <div>
            <h3>Settings</h3>
            <div style={{
              backgroundColor: "#f8f9fa",
              padding: "1.5rem",
              borderRadius: "8px",
              border: "1px solid #e9ecef"
            }}>
              <h4>General Settings</h4>
              <div style={{ marginTop: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem" }}>
                  <input type="checkbox" defaultChecked /> Enable notifications
                </label>
                <label style={{ display: "block", marginBottom: "0.5rem" }}>
                  <input type="checkbox" /> Dark mode
                </label>
                <label style={{ display: "block", marginBottom: "0.5rem" }}>
                  <input type="checkbox" defaultChecked /> Auto-save
                </label>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ marginBottom: "2rem", color: "#333" }}>Dashboard</h1>
      
      {/* Tab Navigation */}
      <div style={{ 
        borderBottom: "1px solid #e9ecef", 
        marginBottom: "2rem" 
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "0.75rem 1.5rem",
              border: "none",
              backgroundColor: activeTab === tab.id ? "#007bff" : "transparent",
              color: activeTab === tab.id ? "white" : "#6c757d",
              cursor: "pointer",
              borderBottom: activeTab === tab.id ? "2px solid #007bff" : "2px solid transparent",
              transition: "all 0.2s"
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {renderTabContent()}
      </div>
    </div>
  );
}

export default Dashboard;
