import React, { useState } from 'react';

function JobForm({ addJob }) {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Applied');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company || !role) return;
    addJob({ company, role, status });
    setCompany('');
    setRole('');
    setStatus('Applied');
  };

  return (
    <form onSubmit={handleSubmit} className="job-form">
      <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" />
      <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Applied</option>
        <option>Interviewing</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>
      <button type="submit">Add Job</button>
    </form>
  );
}

export default JobForm;