import React from "react";

function OverviewPage() {
  return (
    <div style={{ padding: "2rem", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
          Dashboard Overview
        </h1>
        <p style={{ fontSize: "16px", color: "#6b7280", margin: 0 }}>
          Welcome to Smart Attendance University College System
        </p>
      </div>

      {/* KPI Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Total Students */}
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
                Total Students
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            1,248
          </p>
        </div>

        {/* Total Teachers */}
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
              <span style={{ color: "white", fontSize: "20px" }}>🎓</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Total Teachers
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            64
          </p>
        </div>

        {/* Overall Attendance */}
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
              <span style={{ color: "white", fontSize: "20px" }}>📊</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Overall Attendance
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#10b981", margin: 0 }}>
            87%
          </p>
        </div>

        {/* Today's Attendance */}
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
              <span style={{ color: "white", fontSize: "20px" }}>✅</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Today's Attendance
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#10b981", margin: 0 }}>
            1,089
          </p>
        </div>

        {/* Total Tasks */}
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
                Total Tasks
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            342
          </p>
        </div>

        {/* Completed Tasks */}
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
              <span style={{ color: "white", fontSize: "20px" }}>✅</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Completed Tasks
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#10b981", margin: 0 }}>
            286
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Attendance Trends */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 1rem 0" }}>
            Monthly Attendance Trends
          </h3>
          <div style={{
            height: "200px",
            backgroundColor: "#f8fafc",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e5e7eb"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "0.5rem" }}>📈</div>
              <p style={{ color: "#6b7280", margin: 0 }}>Attendance Chart</p>
              <p style={{ color: "#9ca3af", fontSize: "14px", margin: "0.5rem 0 0 0" }}>
                Jan: 85% → Aug: 90%
              </p>
            </div>
          </div>
        </div>

        {/* Task Completion Trends */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 1rem 0" }}>
            Task Completion Trends
          </h3>
          <div style={{
            height: "200px",
            backgroundColor: "#f8fafc",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e5e7eb"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "0.5rem" }}>📊</div>
              <p style={{ color: "#6b7280", margin: 0 }}>Task Completion Chart</p>
              <p style={{ color: "#9ca3af", fontSize: "14px", margin: "0.5rem 0 0 0" }}>
                Avg: 84% completion rate
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Department Performance Table */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e5e7eb"
      }}>
        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 1rem 0" }}>
          Department Performance
        </h3>
        <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 1.5rem 0" }}>
          Overview of all departments
        </p>
        
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Department
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Students
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Teachers
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Total Classes
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Attendance Rate
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Performance
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { dept: "Computer Science", students: 320, teachers: 12, classes: 48, attendance: 92, performance: 95 },
                { dept: "Physics", students: 180, teachers: 8, classes: 32, attendance: 88, performance: 90 },
                { dept: "Mathematics", students: 220, teachers: 10, classes: 40, attendance: 85, performance: 88 },
                { dept: "Chemistry", students: 160, teachers: 7, classes: 28, attendance: 90, performance: 92 },
                { dept: "Biology", students: 200, teachers: 9, classes: 36, attendance: 86, performance: 89 },
                { dept: "English", students: 168, teachers: 6, classes: 24, attendance: 83, performance: 85 }
              ].map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: "#1f2937", fontWeight: "500" }}>
                    {row.dept}
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: "#6b7280" }}>
                    {row.students}
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: "#6b7280" }}>
                    {row.teachers}
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: "#6b7280" }}>
                    {row.classes}
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: row.attendance >= 90 ? "#10b981" : row.attendance >= 80 ? "#f59e0b" : "#ef4444" }}>
                    {row.attendance}%
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{
                      width: "100px",
                      height: "8px",
                      backgroundColor: "#e5e7eb",
                      borderRadius: "4px",
                      overflow: "hidden"
                    }}>
                      <div style={{
                        width: `${row.performance}%`,
                        height: "100%",
                        backgroundColor: "#3b82f6",
                        borderRadius: "4px"
                      }}></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default OverviewPage;
