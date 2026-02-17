
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase/client";
import { useRouter } from "next/navigation";
import "./applications.css";

export default function Applications() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    const { data, error } = await supabase
      .from("hostel_student")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setStudents(data || []);
    }

    setLoading(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  // ✅ DELETE FUNCTION
  async function handleDelete(id) {
    const confirmDelete = confirm("Are you sure you want to delete this application?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("hostel_student")
      .delete()
      .eq("id", id);

    if (!error) {
      // Remove deleted student from UI instantly
      setStudents((prev) => prev.filter((student) => student.id !== id));
    } else {
      alert("Error deleting record");
    }
  }

  // ✅ Group students by year
  const groupedByYear = {
    "1st Year": students.filter((s) => s.year === "1st Year"),
    "2nd Year": students.filter((s) => s.year === "2nd Year"),
    "3rd Year": students.filter((s) => s.year === "3rd Year"),
    "4th Year": students.filter((s) => s.year === "4th Year"),
  };

  return (
    <div className="applications-container">

      <div className="top-bar">
        <h1 className="title">🏠 Admin Portal - Student Applications</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {loading ? (
        <p className="loading">Loading applications...</p>
      ) : (
        <div className="year-columns">

          {Object.entries(groupedByYear).map(([year, studentsInYear]) => (
            <div key={year} className="year-section">
              <h2 className="year-title">{year}</h2>

              {studentsInYear.length === 0 ? (
                <p className="no-data">No students</p>
              ) : (
                studentsInYear.map((student) => (
                  <div key={student.id} className="student-card">

                    {/* 🗑 DELETE ICON */}
                    <span
                      className="delete-icon"
                      onClick={() => handleDelete(student.id)}
                      title="Delete Application"
                    >
                      🗑️
                    </span>

                    <h3>{student.full_name || student.name}</h3>
                    <p><strong>Department:</strong> {student.department ?? "Not Available"}</p>
                    <p><strong>Phone:</strong> {student.phone ?? "Not Available"}</p>
                    <p><strong>CET:</strong> {student.cet}</p>
                    <p><strong>Fees:</strong> ₹{student.fees}</p>
                    <p><strong>Scholar Type:</strong> {student.scholar_type}</p>
                    <p><strong>Status:</strong> {student.status}</p>

                  </div>
                ))
              )}
            </div>
          ))}

        </div>
      )}
    </div>
  );
}
