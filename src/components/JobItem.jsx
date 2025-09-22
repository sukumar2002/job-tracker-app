import React from 'react';

function JobItem({ job, deleteJob, updateStatus }) {
  return (
    <div className="job-card">
      <h3>{job.role} @ {job.company}</h3>
      <p>Status: {job.status}</p>
      <select value={job.status} onChange={(e) => updateStatus(job.id, e.target.value)}>
        <option>Applied</option>
        <option>Interviewing</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>
      <button onClick={() => deleteJob(job.id)}>Delete</button>
    </div>
  );
}

export default JobItem;