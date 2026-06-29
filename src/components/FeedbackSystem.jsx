import React, { useState } from 'react';

export default function FeedbackSystem({ students, feedbacks, onAddFeedback }) {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState({});

  const handleStarClick = (value) => {
    setRating(value);
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!selectedStudentId) {
      newErrors.student = 'Please select a student.';
    }
    if (rating === 0) {
      newErrors.rating = 'Please provide a star rating.';
    }
    if (!comment.trim()) {
      newErrors.comment = 'Comments are required.';
    } else if (comment.trim().length < 5) {
      newErrors.comment = 'Comment must be at least 5 characters long.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const student = students.find(s => s.id === Number(selectedStudentId));
      onAddFeedback({
        id: Date.now(),
        studentId: Number(selectedStudentId),
        studentName: student ? student.name : 'Unknown Student',
        studentRoll: student ? student.rollNumber : '',
        rating,
        comment: comment.trim(),
        date: new Date().toLocaleDateString(undefined, { 
          month: 'short', 
          day: 'numeric', 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      });
      // Clear form
      setSelectedStudentId('');
      setRating(0);
      setComment('');
      setErrors({});
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: '0.25rem' }}>
          Student Feedback System
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Evaluate student behavior, academic progress, and submit reviews.
        </p>
      </div>

      {students.length === 0 ? (
        <div className="glass-card empty-state">
          <svg className="empty-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <h4 className="empty-title">No Students Available</h4>
          <p className="empty-desc">You need to register students before you can write feedback reports.</p>
        </div>
      ) : (
        <div className="feedback-grid">
          {/* Left panel - Submission Form */}
          <div className="glass-card" style={{ height: 'fit-content' }}>
            <h3 className="form-title">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Submit Evaluation
            </h3>
            <form onSubmit={handleSubmit} noValidate>
              {/* Student selector dropdown */}
              <div className="form-group">
                <label className="form-label" htmlFor="studentSelect">Select Student</label>
                <select
                  id="studentSelect"
                  value={selectedStudentId}
                  onChange={(e) => {
                    setSelectedStudentId(e.target.value);
                    if (errors.student) setErrors(prev => ({ ...prev, student: '' }));
                  }}
                  className={`form-input ${errors.student ? 'error' : ''}`}
                  style={{ appearance: 'none', background: 'rgba(255, 255, 255, 0.03) url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%239ca3af\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'M6 8l4 4 4-4\'/%3E%3C/svg%3E") no-repeat right 0.75rem center', backgroundSize: '1.25rem' }}
                >
                  <option value="" style={{ background: 'var(--bg-dark)' }}>-- Choose Student --</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id} style={{ background: 'var(--bg-dark)' }}>
                      {s.name} (Roll: {s.rollNumber})
                    </option>
                  ))}
                </select>
                {errors.student && <span className="error-text">{errors.student}</span>}
              </div>

              {/* Star Rating Selection */}
              <div className="form-group">
                <label className="form-label">Rating Score</label>
                <div className="star-rating-input">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleStarClick(val)}
                      className={`star-btn ${val <= rating ? 'filled' : ''}`}
                      title={`${val} Star`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                {errors.rating && <span className="error-text" style={{ marginTop: '-0.75rem', marginBottom: '0.75rem' }}>{errors.rating}</span>}
              </div>

              {/* Comments Textarea */}
              <div className="form-group">
                <label className="form-label" htmlFor="comment">Feedback / Comments</label>
                <textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    if (errors.comment) setErrors(prev => ({ ...prev, comment: '' }));
                  }}
                  className={`form-input ${errors.comment ? 'error' : ''}`}
                  placeholder="Summarize academic and behavioral progress..."
                  rows="4"
                  style={{ resize: 'vertical' }}
                />
                {errors.comment && <span className="error-text">{errors.comment}</span>}
              </div>

              <button type="submit" className="btn btn-primary" style={{ background: 'var(--secondary-gradient)', boxShadow: '0 4px 15px rgba(155, 81, 224, 0.2)' }}>
                Submit Feedback Report
              </button>
            </form>
          </div>

          {/* Right panel - Reviews feed */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Feedback Reports Feed ({feedbacks.length})
            </h3>
            
            {feedbacks.length === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, padding: '3rem 1rem', border: '1px dashed rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                <span style={{ fontSize: '2rem', marginBottom: '1rem', opacity: 0.3 }}>📝</span>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No feedback reports submitted yet.</p>
              </div>
            ) : (
              <div className="feedback-list">
                {feedbacks.map((f) => (
                  <div key={f.id} className="glass-card feedback-card" style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.015)' }}>
                    <div className="feedback-card-header">
                      <div className="feedback-student-info">
                        {f.studentName}{' '}
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '0.15rem 0.4rem', borderRadius: '4px', marginLeft: '0.25rem' }}>
                          Roll: {f.studentRoll}
                        </span>
                      </div>
                      <div className="feedback-stars">
                        {'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}
                      </div>
                    </div>
                    <p className="feedback-comment">"{f.comment}"</p>
                    <div className="feedback-meta">
                      Submitted: {f.date}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
