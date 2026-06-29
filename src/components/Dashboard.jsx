import React from 'react';

export default function Dashboard({ students, feedbacks }) {
  const totalStudents = students.length;
  
  // Calculate average marks
  const averageMarks = totalStudents > 0 
    ? Math.round((students.reduce((sum, s) => sum + Number(s.marks || 0), 0) / totalStudents) * 10) / 10
    : 0;
  
  // Calculate attendance rate (Present = 100%, Late = 50%, Absent = 0%)
  const presentCount = students.filter(s => s.attendanceStatus === 'present').length;
  const lateCount = students.filter(s => s.attendanceStatus === 'late').length;
  const attendanceRate = totalStudents > 0
    ? Math.round(((presentCount + (lateCount * 0.5)) / totalStudents) * 100)
    : 0;

  const totalFeedback = feedbacks.length;

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: '0.25rem' }}>
          Welcome back, Sangamnath
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Here is a real-time overview of the student performance, attendance, and feedback.
        </p>
      </div>

      <div className="grid-cols-4">
        {/* Total Students Card */}
        <div className="glass-card stat-card">
          <div className="stat-icon primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{totalStudents}</span>
            <span className="stat-label">Total Students</span>
          </div>
        </div>

        {/* Class Average Marks Card */}
        <div className="glass-card stat-card">
          <div className="stat-icon secondary">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="7" />
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{averageMarks} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ 100</span></span>
            <span className="stat-label">Class Average</span>
          </div>
        </div>

        {/* Attendance Rate Card */}
        <div className="glass-card stat-card">
          <div className="stat-icon info">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
              <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{attendanceRate}%</span>
            <span className="stat-label">Attendance Rate</span>
          </div>
        </div>

        {/* Feedback Count Card */}
        <div className="glass-card stat-card">
          <div className="stat-icon accent">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-value">{totalFeedback}</span>
            <span className="stat-label">Feedbacks Recieved</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '2.5rem' }} className="glass-card">
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          Class Insights Summary
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Class Average Performance</span>
              <span style={{ fontWeight: 700, color: 'var(--secondary)' }}>{averageMarks}%</span>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ 
                background: 'var(--secondary-gradient)', 
                height: '100%', 
                width: `${averageMarks}%`, 
                borderRadius: '10px',
                transition: 'width 1s ease-in-out'
              }} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Class Attendance Threshold</span>
              <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{attendanceRate}%</span>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ 
                background: 'var(--primary-gradient)', 
                height: '100%', 
                width: `${attendanceRate}%`, 
                borderRadius: '10px',
                transition: 'width 1s ease-in-out'
              }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
