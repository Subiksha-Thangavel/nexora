import React from "react";

function ManagementPage() {
  return (
    <div style={{ padding: "2rem", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
          Management Dashboard
        </h1>
        <p style={{ fontSize: "16px", color: "#6b7280", margin: 0 }}>
          Manage students, timetables, and system settings
        </p>
      </div>

      {/* Summary Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Student Management */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#3b82f6",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>👥</span>
            </div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1f2937", margin: 0 }}>
                Student Management
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            1,248
          </p>
        </div>

        {/* Timetable Slots */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#10b981",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>📅</span>
            </div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1f2937", margin: 0 }}>
                Timetable Slots
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            480
          </p>
        </div>

        {/* Task Management */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#10b981",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>📋</span>
            </div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1f2937", margin: 0 }}>
                Task Management
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            342
          </p>
        </div>

        {/* System Settings */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#8b5cf6",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>⚙️</span>
            </div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1f2937", margin: 0 }}>
                System Settings
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "16px", fontWeight: "600", color: "#10b981", margin: 0 }}>
            Active
          </p>
        </div>
      </div>

      {/* Management Sections */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Student Management Section */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
                Student Management
              </h3>
              <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
                Manage student accounts and data
              </p>
            </div>
            <button style={{
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "0.5rem 1rem",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span>👤</span>
              + Add Student
            </button>
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            {/* Bulk Import */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Bulk Import
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Import students from CSV file
                  </p>
                </div>
                <button style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  📤 Import
                </button>
              </div>
            </div>

            {/* Face Data Upload */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Face Data Upload
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Upload facial recognition data
                  </p>
                </div>
                <button style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  📤 Upload
                </button>
              </div>
            </div>

            {/* Generate Reports */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Generate Reports
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Export student data
                  </p>
                </div>
                <button style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  📥 Export
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Timetable Management Section */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
                Timetable Management
              </h3>
              <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
                Create and manage class schedules
              </p>
            </div>
            <button style={{
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "0.5rem 1rem",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer"
            }}>
              + Create Schedule
            </button>
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            {/* Semester Timetable */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Semester Timetable
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Manage semester-wide schedules
                  </p>
                </div>
                <button style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  📅 Manage
                </button>
              </div>
            </div>

            {/* Free Hour Detection */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Free Hour Detection
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Auto-assign tasks during free periods
                  </p>
                </div>
                <button style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  ⚙️ Configure
                </button>
              </div>
            </div>

            {/* Room Assignment */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Room Assignment
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Assign teachers to classrooms
                  </p>
                </div>
                <button style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  🏢 Assign
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Control Section */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e5e7eb"
      }}>
        <div style={{ marginBottom: "1rem" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
            Attendance Control
          </h3>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            Override and manage attendance records
          </p>
        </div>

        {/* Attendance Summary Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1rem",
          marginBottom: "1.5rem"
        }}>
          {/* Approved Overrides */}
          <div style={{
            backgroundColor: "#f0fdf4",
            borderRadius: "8px",
            padding: "1rem",
            border: "1px solid #bbf7d0"
          }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "20px", marginRight: "0.5rem" }}>✅</span>
              <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: 0 }}>
                Approved Overrides
              </h4>
            </div>
            <p style={{ fontSize: "24px", fontWeight: "bold", color: "#10b981", margin: "0 0 0.25rem 0" }}>
              12
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
              This month
            </p>
          </div>

          {/* Pending Requests */}
          <div style={{
            backgroundColor: "#fef2f2",
            borderRadius: "8px",
            padding: "1rem",
            border: "1px solid #fecaca"
          }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "20px", marginRight: "0.5rem" }}>❌</span>
              <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: 0 }}>
                Pending Requests
              </h4>
            </div>
            <p style={{ fontSize: "24px", fontWeight: "bold", color: "#ef4444", margin: "0 0 0.25rem 0" }}>
              5
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
              Awaiting review
            </p>
          </div>

          {/* System Accuracy */}
          <div style={{
            backgroundColor: "#eff6ff",
            borderRadius: "8px",
            padding: "1rem",
            border: "1px solid #bfdbfe"
          }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "20px", marginRight: "0.5rem" }}>📊</span>
              <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: 0 }}>
                System Accuracy
              </h4>
            </div>
            <p style={{ fontSize: "24px", fontWeight: "bold", color: "#3b82f6", margin: "0 0 0.25rem 0" }}>
              98.7%
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
              Face recognition
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button style={{
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "0.75rem 1rem",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <span>👁️</span>
            Review Requests
          </button>
          
          <button style={{
            backgroundColor: "white",
            color: "#6b7280",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            padding: "0.75rem 1rem",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <span>📥</span>
            Export Override Log
          </button>
          
          <button style={{
            backgroundColor: "white",
            color: "#6b7280",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            padding: "0.75rem 1rem",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <span>⚙️</span>
            Configure Rules
          </button>
        </div>
      </div>
    </div>
  );
}

export default ManagementPage;
