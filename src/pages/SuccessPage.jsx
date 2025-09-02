import React, { useEffect, useState } from "react";

function SuccessPage({ user, onLogout, onContinue }) {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    setTimeout(() => setShowAnimation(true), 100);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1rem"
    }}>
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        padding: "3rem 2rem",
        width: "100%",
        maxWidth: "500px",
        textAlign: "center"
      }}>
        {/* Success Animation */}
        <div style={{
          marginBottom: "2rem",
          transform: showAnimation ? "scale(1)" : "scale(0)",
          transition: "transform 0.5s ease-out"
        }}>
          <div style={{
            width: "80px",
            height: "80px",
            backgroundColor: "#10b981",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1.5rem auto",
            animation: showAnimation ? "pulse 2s infinite" : "none"
          }}>
            <span style={{ color: "white", fontSize: "32px" }}>✓</span>
          </div>
        </div>

        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{
            fontSize: "28px",
            fontWeight: "bold",
            color: "#1f2937",
            margin: "0 0 0.5rem 0"
          }}>
            Login Successful! 🎉
          </h1>
          <p style={{
            fontSize: "16px",
            color: "#6b7280",
            margin: 0
          }}>
            Welcome to Smart Attendance University College System
          </p>
        </div>

        {/* User Info Card */}
        <div style={{
          backgroundColor: "#f8fafc",
          borderRadius: "8px",
          padding: "1.5rem",
          marginBottom: "2rem",
          border: "1px solid #e5e7eb"
        }}>
          <h3 style={{
            fontSize: "18px",
            fontWeight: "600",
            color: "#374151",
            margin: "0 0 1rem 0"
          }}>
            User Information
          </h3>
          
          <div style={{ textAlign: "left" }}>
            <div style={{ marginBottom: "0.75rem" }}>
              <span style={{
                fontSize: "14px",
                fontWeight: "500",
                color: "#6b7280",
                display: "inline-block",
                width: "80px"
              }}>
                Name:
              </span>
              <span style={{
                fontSize: "14px",
                color: "#1f2937",
                fontWeight: "500"
              }}>
                {user.fullName || user.username || "User"}
              </span>
            </div>
            
            <div style={{ marginBottom: "0.75rem" }}>
              <span style={{
                fontSize: "14px",
                fontWeight: "500",
                color: "#6b7280",
                display: "inline-block",
                width: "80px"
              }}>
                Email:
              </span>
              <span style={{
                fontSize: "14px",
                color: "#1f2937",
                fontWeight: "500"
              }}>
                {user.email || user.username}
              </span>
            </div>
            
            <div style={{ marginBottom: "0.75rem" }}>
              <span style={{
                fontSize: "14px",
                fontWeight: "500",
                color: "#6b7280",
                display: "inline-block",
                width: "80px"
              }}>
                Status:
              </span>
              <span style={{
                fontSize: "14px",
                color: "#10b981",
                fontWeight: "500",
                backgroundColor: "#d1fae5",
                padding: "0.25rem 0.5rem",
                borderRadius: "4px"
              }}>
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div style={{
          backgroundColor: "#eff6ff",
          borderRadius: "8px",
          padding: "1.5rem",
          marginBottom: "2rem",
          border: "1px solid #bfdbfe"
        }}>
          <h3 style={{
            fontSize: "16px",
            fontWeight: "600",
            color: "#1e40af",
            margin: "0 0 1rem 0"
          }}>
            🎓 Available Features
          </h3>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "0.75rem",
            fontSize: "14px"
          }}>
            <div style={{
              backgroundColor: "white",
              padding: "0.75rem",
              borderRadius: "6px",
              border: "1px solid #dbeafe"
            }}>
              📊 Dashboard
            </div>
            <div style={{
              backgroundColor: "white",
              padding: "0.75rem",
              borderRadius: "6px",
              border: "1px solid #dbeafe"
            }}>
              👥 Attendance
            </div>
            <div style={{
              backgroundColor: "white",
              padding: "0.75rem",
              borderRadius: "6px",
              border: "1px solid #dbeafe"
            }}>
              📈 Reports
            </div>
            <div style={{
              backgroundColor: "white",
              padding: "0.75rem",
              borderRadius: "6px",
              border: "1px solid #dbeafe"
            }}>
              ⚙️ Settings
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          flexWrap: "wrap"
        }}>
          <button
            onClick={onContinue}
            style={{
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "0.75rem 1.5rem",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "background-color 0.2s"
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = "#2563eb"}
            onMouseOut={(e) => e.target.style.backgroundColor = "#3b82f6"}
          >
            Continue to Dashboard
          </button>
          
          <button
            onClick={onLogout}
            style={{
              backgroundColor: "transparent",
              color: "#6b7280",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "0.75rem 1.5rem",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#f9fafb";
              e.target.style.borderColor = "#9ca3af";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.borderColor = "#d1d5db";
            }}
          >
            Logout
          </button>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: "2rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid #e5e7eb"
        }}>
          <p style={{
            fontSize: "12px",
            color: "#9ca3af",
            margin: 0
          }}>
            Smart Attendance University College System v1.0
          </p>
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>
    </div>
  );
}

export default SuccessPage;
