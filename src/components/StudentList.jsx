import React, { useState } from 'react';

export default function StudentList({ students, onDeleteStudent }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredStudents = students.filter((student) => {
    const searchVal = searchTerm.toLowerCase();
    return (
      student.name.toLowerCase().includes(searchVal) ||
      student.rollNumber.toString().includes(searchVal)
    );
  });

  // Helper to determine mark categories for border accents
  const getMarksClass = (marks) => {
    if (marks >= 85) return 'high-marks';
    if (marks < 40) return 'low-marks';
    return '';
  };

  // Helper to determine mark status text colors
  const getMarksColorClass = (marks) => {
    if (marks >= 85) return 'text-success';
    if (marks < 40) return 'text-danger';
    return 'text-warning';
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="list-header">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Student Directory</h3>
        <div className="search-bar">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search by roll or name..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="glass-card empty-state">
          <svg className="empty-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="9" y1="15" x2="15" y2="15" />
            <line x1="9" y1="11" x2="15" y2="11" />
            <line x1="9" y1="18" x2="10" y2="18" />
          </svg>
          <h4 className="empty-title">No Records Found</h4>
          <p className="empty-desc">
            {students.length === 0 
              ? 'Get started by filling out the registration form on the left.' 
              : `No matches found for "${searchTerm}". Try another search.`}
          </p>
        </div>
      ) : (
        <div className="cards-container">
          {filteredStudents.map((student) => (
            <div 
              key={student.id} 
              className={`glass-card student-card ${getMarksClass(student.marks)}`}
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <div className="student-header">
                  <span className="student-name">{student.name}</span>
                  <span className="student-roll">ROLL: {student.rollNumber}</span>
                </div>

                <div className="student-details">
                  {/* Email */}
                  <div className="detail-item">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="detail-val">{student.email}</span>
                  </div>

                  {/* Phone */}
                  <div className="detail-item">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="detail-val">{student.phone}</span>
                  </div>
                </div>
              </div>

              <div className="student-footer">
                <div>
                  <div className={`marks-badge ${getMarksColorClass(student.marks)}`}>
                    <span>{student.marks}</span> / 100
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '0.15rem' }}>
                    Marks Obtained
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className={`badge-status ${student.attendanceStatus || 'present'}`}>
                    {student.attendanceStatus || 'present'}
                  </span>
                  
                  <button 
                    onClick={() => onDeleteStudent(student.id)} 
                    className="btn-delete-icon" 
                    title="Delete Record"
                    aria-label="Delete Student"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
