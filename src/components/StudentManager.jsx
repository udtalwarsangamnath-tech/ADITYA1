import React from 'react';
import StudentForm from './StudentForm';
import StudentList from './StudentList';

export default function StudentManager({ students, onAddStudent, onDeleteStudent }) {
  return (
    <div className="grid-main">
      {/* Left side - Registration Form */}
      <div>
        <StudentForm onAddStudent={onAddStudent} existingStudents={students} />
      </div>

      {/* Right side - Dynamic Student Directory */}
      <div style={{ height: '100%' }}>
        <StudentList students={students} onDeleteStudent={onDeleteStudent} />
      </div>
    </div>
  );
}
