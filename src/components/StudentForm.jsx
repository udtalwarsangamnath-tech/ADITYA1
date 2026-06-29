import React, { useState } from 'react';

export default function StudentForm({ onAddStudent, existingStudents }) {
  const [formData, setFormData] = useState({
    rollNumber: '',
    name: '',
    marks: '',
    email: '',
    phone: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Real-time Keystroke Interception
    if (name === 'rollNumber') {
      // Only allow digits (0-9)
      if (value !== '' && !/^\d+$/.test(value)) return;
    }

    if (name === 'name') {
      // Only allow alphabetic characters and spaces
      if (value !== '' && !/^[A-Za-z\s]+$/.test(value)) return;
    }

    if (name === 'phone') {
      // Only allow digits (0-9) and max 10 characters
      if (value !== '' && !/^\d+$/.test(value)) return;
      if (value.length > 10) return;
    }

    if (name === 'marks') {
      // Only allow digits (0-9) and value up to 100
      if (value !== '' && !/^\d+$/.test(value)) return;
      if (value !== '' && Number(value) > 100) return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const { rollNumber, name, marks, email, phone } = formData;

    // Roll number validation
    if (!rollNumber.trim()) {
      newErrors.rollNumber = 'Roll number is required.';
    } else {
      const rollNum = Number(rollNumber);
      if (isNaN(rollNum) || rollNum <= 0 || !Number.isInteger(rollNum)) {
        newErrors.rollNumber = 'Roll number must be a positive integer.';
      } else if (existingStudents.some(s => Number(s.rollNumber) === rollNum)) {
        newErrors.rollNumber = 'Roll number already exists.';
      }
    }

    // Name validation
    if (!name.trim()) {
      newErrors.name = 'Name is required.';
    } else if (!/^[A-Za-z\s]{2,40}$/.test(name.trim())) {
      newErrors.name = 'Name must be 2-40 letters/spaces only.';
    }

    // Marks validation
    if (!marks.trim()) {
      newErrors.marks = 'Marks are required.';
    } else {
      const score = Number(marks);
      if (isNaN(score) || score < 0 || score > 100) {
        newErrors.marks = 'Marks must be a number between 0 and 100.';
      }
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())) {
      newErrors.email = 'Invalid email format.';
    }

    // Phone validation
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(phone.trim())) {
      newErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAddStudent({
        ...formData,
        rollNumber: Number(formData.rollNumber),
        marks: Number(formData.marks),
        id: Date.now(),
        attendanceStatus: 'present', // Default attendance
      });
      // Reset form
      setFormData({
        rollNumber: '',
        name: '',
        marks: '',
        email: '',
        phone: '',
      });
      setErrors({});
    }
  };

  return (
    <div className="glass-card">
      <h3 className="form-title">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="8.5" cy="7" r="4" />
          <line x1="20" y1="8" x2="20" y2="14" />
          <line x1="23" y1="11" x2="17" y2="11" />
        </svg>
        Register New Student
      </h3>
      <form onSubmit={handleSubmit} noValidate>
        {/* Roll Number Input */}
        <div className="form-group">
          <label className="form-label" htmlFor="rollNumber">Roll Number</label>
          <input
            type="text"
            id="rollNumber"
            name="rollNumber"
            className={`form-input ${errors.rollNumber ? 'error' : ''}`}
            placeholder="e.g. 101"
            value={formData.rollNumber}
            onChange={handleChange}
          />
          {errors.rollNumber && <span className="error-text">{errors.rollNumber}</span>}
        </div>

        {/* Name Input */}
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="e.g. John Doe"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        {/* Marks Input */}
        <div className="form-group">
          <label className="form-label" htmlFor="marks">Marks Obtained</label>
          <input
            type="number"
            id="marks"
            name="marks"
            className={`form-input ${errors.marks ? 'error' : ''}`}
            placeholder="Range: 0 - 100"
            value={formData.marks}
            onChange={handleChange}
          />
          {errors.marks && <span className="error-text">{errors.marks}</span>}
        </div>

        {/* Email Input */}
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="e.g. name@domain.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Phone Input */}
        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone Number</label>
          <input
            type="text"
            id="phone"
            name="phone"
            className={`form-input ${errors.phone ? 'error' : ''}`}
            placeholder="10-digit number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
          Add Student Record
        </button>
      </form>
    </div>
  );
}
