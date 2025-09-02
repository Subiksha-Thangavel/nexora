import React, { useState } from "react";

function TeachersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");

  const teachers = [
    {
      id: 1,
      name: "Dr. Smith",
      email: "smith@college.edu",
      department: "Physics",
      subjects: ["Physics I", "Quantum Mechanics"],
      students: 89,
      attendance: 92
    },
    {
      id: 2,
      name: "Prof. Johnson",
      email: "johnson@college.edu",
      department: "Computer Science",
      subjects: ["Data Structures", "Algorithms"],
      students: 112,
      attendance: 88
    },
    {
      id: 3,
      name: "Dr. Williams",
      email: "williams@college.edu",
      department: "Mathematics",
      subjects: ["Calculus", "Linear Algebra"],
      students: 95,
      attendance: 94
    },
    {
      id: 4,
      name: "Prof. Brown",
      email: "brown@college.edu",
      department: "Chemistry",
      subjects: ["Organic Chemistry", "Biochemistry"],
      students: 78,
      attendance: 90
    },
    {
      id: 5,
      name: "Dr. Davis",
      email: "davis@college.edu",
      department: "Biology",
      subjects: ["Cell Biology", "Genetics"],
      students: 85,
      attendance: 87
    },
    {
      id: 6,
      name: "Prof. Wilson",
      email: "wilson@college.edu",
      department: "English",
      subjects: ["Literature", "Creative Writing"],
      students: 65,
      attendance: 91
    }
  ];

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         teacher.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === "all" || teacher.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div style={{ padding: "2rem", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
          Teacher Management
        </h1>
        <p style={{ fontSize: "16px", color: "#6b7280", margin: 0 }}>
          Manage teachers and their performance
        </p>
      </div>

      {/* Teacher Management Card */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e5e7eb"
      }}>
        {/* Action Buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <div>
            <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
              Teacher Management
            </h3>
            <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
              Manage teachers and their performance
            </p>
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button style={{
              backgroundColor: "white",
              color: "#6b7280",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "0.5rem 1rem",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span>📥</span>
              Export
            </button>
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
              Add Teacher
            </button>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
          {/* Search Input */}
          <div style={{ position: "relative", flex: "1", minWidth: "250px" }}>
            <input
              type="text"
              placeholder="Search teachers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem 0.75rem 0.75rem 2.5rem",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
                fontSize: "14px",
                outline: "none",
                boxSizing: "border-box"
              }}
            />
            <span style={{
              position: "absolute",
              left: "0.75rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#9ca3af",
              fontSize: "16px"
            }}>
              🔍
            </span>
          </div>

          {/* Filter Dropdown */}
          <div style={{ minWidth: "200px" }}>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
                fontSize: "14px",
                outline: "none",
                backgroundColor: "white",
                cursor: "pointer"
              }}
            >
              <option value="all">Filter by department</option>
              <option value="Physics">Physics</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Biology">Biology</option>
              <option value="English">English</option>
            </select>
          </div>
        </div>

        {/* Teachers Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Teacher
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Department
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Subjects
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Students
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Avg. Attendance
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  {/* Teacher Column */}
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <div style={{
                        width: "40px",
                        height: "40px",
                        backgroundColor: "#3b82f6",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: "0.75rem",
                        color: "white",
                        fontSize: "14px",
                        fontWeight: "500"
                      }}>
                        {getInitials(teacher.name)}
                      </div>
                      <div>
                        <p style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                          {teacher.name}
                        </p>
                        <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                          {teacher.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Department Column */}
                  <td style={{ padding: "0.75rem" }}>
                    <span style={{
                      fontSize: "14px",
                      color: "#1f2937",
                      fontWeight: "500"
                    }}>
                      {teacher.department}
                    </span>
                  </td>

                  {/* Subjects Column */}
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                      {teacher.subjects.map((subject, index) => (
                        <span
                          key={index}
                          style={{
                            backgroundColor: "#eff6ff",
                            color: "#1e40af",
                            padding: "0.25rem 0.5rem",
                            borderRadius: "4px",
                            fontSize: "12px",
                            fontWeight: "500"
                          }}
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Students Column */}
                  <td style={{ padding: "0.75rem" }}>
                    <span style={{
                      fontSize: "14px",
                      color: "#1f2937",
                      fontWeight: "500"
                    }}>
                      {teacher.students}
                    </span>
                  </td>

                  {/* Average Attendance Column */}
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span style={{
                        fontSize: "14px",
                        color: teacher.attendance >= 90 ? "#10b981" : teacher.attendance >= 80 ? "#f59e0b" : "#ef4444",
                        fontWeight: "500"
                      }}>
                        {teacher.attendance}%
                      </span>
                      <div style={{
                        width: "60px",
                        height: "6px",
                        backgroundColor: "#e5e7eb",
                        borderRadius: "3px",
                        overflow: "hidden"
                      }}>
                        <div style={{
                          width: `${teacher.attendance}%`,
                          height: "100%",
                          backgroundColor: teacher.attendance >= 90 ? "#10b981" : teacher.attendance >= 80 ? "#f59e0b" : "#ef4444",
                          borderRadius: "3px"
                        }}></div>
                      </div>
                    </div>
                  </td>

                  {/* Actions Column */}
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button style={{
                        backgroundColor: "white",
                        color: "#6b7280",
                        border: "1px solid #d1d5db",
                        borderRadius: "4px",
                        padding: "0.25rem 0.5rem",
                        fontSize: "12px",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                      onMouseOver={(e) => {
                        e.target.style.backgroundColor = "#f9fafb";
                        e.target.style.borderColor = "#9ca3af";
                      }}
                      onMouseOut={(e) => {
                        e.target.style.backgroundColor = "white";
                        e.target.style.borderColor = "#d1d5db";
                      }}
                      >
                        View
                      </button>
                      <button style={{
                        backgroundColor: "white",
                        color: "#6b7280",
                        border: "1px solid #d1d5db",
                        borderRadius: "4px",
                        padding: "0.25rem 0.5rem",
                        fontSize: "12px",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                      onMouseOver={(e) => {
                        e.target.style.backgroundColor = "#f9fafb";
                        e.target.style.borderColor = "#9ca3af";
                      }}
                      onMouseOut={(e) => {
                        e.target.style.backgroundColor = "white";
                        e.target.style.borderColor = "#d1d5db";
                      }}
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "1rem",
          paddingTop: "1rem",
          borderTop: "1px solid #e5e7eb"
        }}>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            Showing {filteredTeachers.length} of {teachers.length} teachers
          </p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button style={{
              backgroundColor: "white",
              color: "#6b7280",
              border: "1px solid #d1d5db",
              borderRadius: "4px",
              padding: "0.5rem",
              fontSize: "14px",
              cursor: "pointer"
            }}>
              Previous
            </button>
            <button style={{
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "4px",
              padding: "0.5rem",
              fontSize: "14px",
              cursor: "pointer"
            }}>
              1
            </button>
            <button style={{
              backgroundColor: "white",
              color: "#6b7280",
              border: "1px solid #d1d5db",
              borderRadius: "4px",
              padding: "0.5rem",
              fontSize: "14px",
              cursor: "pointer"
            }}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeachersPage;
