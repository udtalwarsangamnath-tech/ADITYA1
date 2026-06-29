import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import StudentManager from './components/StudentManager';
import AttendanceMarker from './components/AttendanceMarker';
import FeedbackSystem from './components/FeedbackSystem';
import TheoryAnswers from './components/TheoryAnswers';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Pre-populate with beautiful dummy records for a premium visual demo
  const [students, setStudents] = useState([
    {
      id: 1,
      rollNumber: 101,
      name: "Alice Vance",
      marks: 92,
      email: "alice.vance@academy.edu",
      phone: "9876543210",
      attendanceStatus: "present"
    },
    {
      id: 2,
      rollNumber: 102,
      name: "Bob Miller",
      marks: 38,
      email: "bob.miller@academy.edu",
      phone: "9988776655",
      attendanceStatus: "absent"
    },
    {
      id: 3,
      rollNumber: 103,
      name: "Charlie Smith",
      marks: 74,
      email: "charlie.s@academy.edu",
      phone: "9123456789",
      attendanceStatus: "late"
    }
  ]);

  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      studentId: 1,
      studentName: "Alice Vance",
      studentRoll: 101,
      rating: 5,
      comment: "Exceptional academic performance and highly proactive in class discussions.",
      date: "Jun 28, 10:15 AM"
    },
    {
      id: 2,
      studentId: 2,
      studentName: "Bob Miller",
      studentRoll: 102,
      rating: 2,
      comment: "Missing several homework sheets. Attendance issues are negatively affecting performance.",
      date: "Jun 28, 11:30 AM"
    }
  ]);

  const handleAddStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  const handleDeleteStudent = (id) => {
    // Remove the student
    setStudents((prev) => prev.filter((s) => s.id !== id));
    // Remove student feedbacks to keep data consistent
    setFeedbacks((prev) => prev.filter((f) => f.studentId !== id));
  };

  const handleUpdateAttendance = (studentId, status) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, attendanceStatus: status } : s))
    );
  };

  const handleAddFeedback = (newFeedback) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard students={students} feedbacks={feedbacks} />;
      case 'directory':
        return (
          <StudentManager
            students={students}
            onAddStudent={handleAddStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        );
      case 'attendance':
        return (
          <AttendanceMarker
            students={students}
            onUpdateAttendance={handleUpdateAttendance}
          />
        );
      case 'feedback':
        return (
          <FeedbackSystem
            students={students}
            feedbacks={feedbacks}
            onAddFeedback={handleAddFeedback}
          />
        );
      case 'theory':
        return <TheoryAnswers />;
      default:
        return <Dashboard students={students} feedbacks={feedbacks} />;
    }
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-brand">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#cyanGlow)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 4px rgba(0, 242, 254, 0.4))' }}>
            <defs>
              <linearGradient id="cyanGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f2fe" />
                <stop offset="100%" stopColor="#4facfe" />
              </linearGradient>
            </defs>
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
          </svg>
          Student Management System
        </div>
        <ul className="nav-links">
          <li className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('dashboard')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="9" />
                <rect x="14" y="3" width="7" height="5" />
                <rect x="14" y="12" width="7" height="9" />
                <rect x="3" y="16" width="7" height="5" />
              </svg>
              Dashboard
            </button>
          </li>
          <li className={`nav-item ${activeTab === 'directory' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('directory')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              Directory
            </button>
          </li>
          <li className={`nav-item ${activeTab === 'attendance' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('attendance')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Attendance
            </button>
          </li>
          <li className={`nav-item ${activeTab === 'feedback' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('feedback')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Feedback
            </button>
          </li>
          <li className={`nav-item ${activeTab === 'theory' ? 'active' : ''}`}>
            <button onClick={() => setActiveTab('theory')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
              Theory Report
            </button>
          </li>
        </ul>
      </nav>

      {/* Main content body */}
      <main className="main-content">
        {renderActiveView()}
      </main>

      {/* Modern footer */}
      <footer className="footer">
        <p>
          Student Management System &copy; {new Date().getFullYear()} &bull; Crafted with <span>&hearts;</span> for React Assignment
        </p>
      </footer>
    </div>
  );
}
