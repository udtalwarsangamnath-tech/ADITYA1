import React from 'react';

export default function AttendanceMarker({ students, onUpdateAttendance }) {
  const total = students.length;
  const present = students.filter(s => s.attendanceStatus === 'present').length;
  const absent = students.filter(s => s.attendanceStatus === 'absent').length;
  const late = students.filter(s => s.attendanceStatus === 'late').length;

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: '0.25rem' }}>
          Attendance Tracker
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Mark and manage student attendance daily. Changes are saved dynamically.
        </p>
      </div>

      {total === 0 ? (
        <div className="glass-card empty-state">
          <svg className="empty-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h4 className="empty-title">No Students Registered</h4>
          <p className="empty-desc">Register students in the Directory tab first to manage attendance.</p>
        </div>
      ) : (
        <div className="attendance-grid">
          {/* Summary Stat Cards */}
          <div className="grid-cols-4" style={{ marginBottom: '1.5rem' }}>
            <div className="glass-card stat-card" style={{ padding: '1.25rem' }}>
              <div className="stat-icon primary" style={{ width: '44px', height: '44px' }}>
                {total}
              </div>
              <div className="stat-info">
                <span className="stat-value" style={{ fontSize: '1.4rem' }}>{total}</span>
                <span className="stat-label" style={{ fontSize: '0.75rem' }}>Registered</span>
              </div>
            </div>

            <div className="glass-card stat-card" style={{ padding: '1.25rem' }}>
              <div className="stat-icon" style={{ width: '44px', height: '44px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)' }}>
                {present}
              </div>
              <div className="stat-info">
                <span className="stat-value" style={{ fontSize: '1.4rem', color: 'var(--success)' }}>{present}</span>
                <span className="stat-label" style={{ fontSize: '0.75rem' }}>Present</span>
              </div>
            </div>

            <div className="glass-card stat-card" style={{ padding: '1.25rem' }}>
              <div className="stat-icon" style={{ width: '44px', height: '44px', background: 'rgba(255, 8, 100, 0.15)', color: 'var(--accent)' }}>
                {absent}
              </div>
              <div className="stat-info">
                <span className="stat-value" style={{ fontSize: '1.4rem', color: 'var(--accent)' }}>{absent}</span>
                <span className="stat-label" style={{ fontSize: '0.75rem' }}>Absent</span>
              </div>
            </div>

            <div className="glass-card stat-card" style={{ padding: '1.25rem' }}>
              <div className="stat-icon" style={{ width: '44px', height: '44px', background: 'rgba(245, 158, 11, 0.15)', color: 'var(--warning)' }}>
                {late}
              </div>
              <div className="stat-info">
                <span className="stat-value" style={{ fontSize: '1.4rem', color: 'var(--warning)' }}>{late}</span>
                <span className="stat-label" style={{ fontSize: '0.75rem' }}>Late</span>
              </div>
            </div>
          </div>

          {/* Table list */}
          <div className="glass-card attendance-table-card">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th style={{ width: '15%' }}>Roll No</th>
                  <th style={{ width: '35%' }}>Student Name</th>
                  <th style={{ width: '20%' }}>Current Status</th>
                  <th style={{ width: '30%', textRight: 'right' }}>Mark Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <strong style={{ color: 'var(--primary)' }}>#{student.rollNumber}</strong>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{student.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{student.email}</div>
                    </td>
                    <td>
                      <span className={`badge-status ${student.attendanceStatus}`}>
                        {student.attendanceStatus}
                      </span>
                    </td>
                    <td>
                      <div className="attendance-actions">
                        <button
                          onClick={() => onUpdateAttendance(student.id, 'present')}
                          className={`status-btn ${student.attendanceStatus === 'present' ? 'active present' : ''}`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => onUpdateAttendance(student.id, 'absent')}
                          className={`status-btn ${student.attendanceStatus === 'absent' ? 'active absent' : ''}`}
                        >
                          Absent
                        </button>
                        <button
                          onClick={() => onUpdateAttendance(student.id, 'late')}
                          className={`status-btn ${student.attendanceStatus === 'late' ? 'active late' : ''}`}
                        >
                          Late
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
