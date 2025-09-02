import React from "react";

function AnalyticsPage() {
  return (
    <div style={{ padding: "2rem", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
          Analytics Dashboard
        </h1>
        <p style={{ fontSize: "16px", color: "#6b7280", margin: 0 }}>
          Comprehensive analytics and performance metrics
        </p>
      </div>

      {/* Key Metrics Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Growth Rate */}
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
              <span style={{ color: "white", fontSize: "20px" }}>📈</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Growth Rate
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#10b981", margin: "0 0 0.25rem 0" }}>
            +12.5%
          </p>
          <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
            Vs last semester
          </p>
        </div>

        {/* Active Users */}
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
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Active Users
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#3b82f6", margin: "0 0 0.25rem 0" }}>
            1,312
          </p>
          <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
            Daily average
          </p>
        </div>

        {/* Task Completion */}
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
              <span style={{ color: "white", fontSize: "20px" }}>📚</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Task Completion
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#8b5cf6", margin: "0 0 0.25rem 0" }}>
            94.2%
          </p>
          <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
            Average rate
          </p>
        </div>

        {/* System Uptime */}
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
              backgroundColor: "#f59e0b",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>⏰</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                System Uptime
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#f59e0b", margin: "0 0 0.25rem 0" }}>
            99.8%
          </p>
          <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
            This month
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* System-Wide Performance */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
            System-Wide Performance
          </h3>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 1rem 0" }}>
            Combined attendance and task completion metrics
          </p>
          <div style={{
            height: "300px",
            backgroundColor: "#f8fafc",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e5e7eb",
            position: "relative"
          }}>
            {/* Mock Chart Grid */}
            <div style={{
              position: "absolute",
              top: "1rem",
              left: "1rem",
              right: "1rem",
              bottom: "1rem",
              display: "grid",
              gridTemplateColumns: "repeat(8, 1fr)",
              gridTemplateRows: "repeat(4, 1fr)",
              gap: "1px",
              opacity: 0.3
            }}>
              {Array.from({ length: 32 }).map((_, i) => (
                <div key={i} style={{ backgroundColor: "#d1d5db" }}></div>
              ))}
            </div>
            <div style={{ textAlign: "center", zIndex: 1 }}>
              <div style={{ fontSize: "48px", marginBottom: "0.5rem" }}>📊</div>
              <p style={{ color: "#6b7280", margin: 0, fontSize: "16px" }}>Performance Chart</p>
              <p style={{ color: "#9ca3af", fontSize: "14px", margin: "0.5rem 0 0 0" }}>
                Jan: 280 → Aug: 320
              </p>
            </div>
          </div>
        </div>

        {/* Department Task Performance */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
            Department Task Performance
          </h3>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 1rem 0" }}>
            Task completion rates by department
          </p>
          <div style={{
            height: "300px",
            backgroundColor: "#f8fafc",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e5e7eb",
            position: "relative"
          }}>
            {/* Mock Bar Chart */}
            <div style={{
              position: "absolute",
              top: "1rem",
              left: "1rem",
              right: "1rem",
              bottom: "1rem",
              display: "flex",
              alignItems: "end",
              justifyContent: "space-around",
              padding: "1rem 0"
            }}>
              {[
                { height: "90%", label: "CS", color: "#3b82f6" },
                { height: "87%", label: "Physics", color: "#10b981" },
                { height: "84%", label: "Math", color: "#f59e0b" },
                { height: "89%", label: "Chem", color: "#8b5cf6" },
                { height: "85%", label: "Bio", color: "#ef4444" },
                { height: "82%", label: "Eng", color: "#06b6d4" }
              ].map((bar, index) => (
                <div key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{
                    width: "30px",
                    height: bar.height,
                    backgroundColor: bar.color,
                    borderRadius: "4px 4px 0 0"
                  }}></div>
                  <span style={{ fontSize: "12px", color: "#6b7280", fontWeight: "500" }}>{bar.label}</span>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", zIndex: 1, position: "absolute", bottom: "1rem", left: "50%", transform: "translateX(-50%)" }}>
              <p style={{ color: "#6b7280", margin: 0, fontSize: "14px" }}>Task Completion Rates</p>
            </div>
          </div>
        </div>
      </div>

      {/* Task Management Analytics */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e5e7eb"
      }}>
        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
          Task Management Analytics
        </h3>
        <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 1rem 0" }}>
          Comprehensive view of task assignment and completion patterns
        </p>
        <div style={{
          height: "300px",
          backgroundColor: "#f8fafc",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid #e5e7eb",
          position: "relative"
        }}>
          {/* Mock Bar Chart with Two Bars per Month */}
          <div style={{
            position: "absolute",
            top: "1rem",
            left: "1rem",
            right: "1rem",
            bottom: "1rem",
            display: "flex",
            alignItems: "end",
            justifyContent: "space-around",
            padding: "1rem 0"
          }}>
            {[
              { assigned: "75%", completed: "65%", label: "Jan" },
              { assigned: "80%", completed: "70%", label: "Feb" },
              { assigned: "85%", completed: "75%", label: "Mar" },
              { assigned: "90%", completed: "80%", label: "Apr" },
              { assigned: "88%", completed: "78%", label: "May" },
              { assigned: "92%", completed: "82%", label: "Jun" },
              { assigned: "95%", completed: "85%", label: "Jul" },
              { assigned: "98%", completed: "88%", label: "Aug" }
            ].map((month, index) => (
              <div key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                <div style={{ display: "flex", gap: "2px", alignItems: "end" }}>
                  <div style={{
                    width: "15px",
                    height: month.assigned,
                    backgroundColor: "#3b82f6",
                    borderRadius: "2px 2px 0 0"
                  }}></div>
                  <div style={{
                    width: "15px",
                    height: month.completed,
                    backgroundColor: "#10b981",
                    borderRadius: "2px 2px 0 0"
                  }}></div>
                </div>
                <span style={{ fontSize: "12px", color: "#6b7280", fontWeight: "500" }}>{month.label}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", zIndex: 1, position: "absolute", bottom: "1rem", left: "50%", transform: "translateX(-50%)" }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <div style={{ width: "12px", height: "12px", backgroundColor: "#3b82f6", borderRadius: "2px" }}></div>
                <span style={{ fontSize: "12px", color: "#6b7280" }}>Assigned</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <div style={{ width: "12px", height: "12px", backgroundColor: "#10b981", borderRadius: "2px" }}></div>
                <span style={{ fontSize: "12px", color: "#6b7280" }}>Completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
