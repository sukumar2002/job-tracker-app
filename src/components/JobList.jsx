import React from 'react';
import JobItem from './JobItem';

function JobList({ jobs, deleteJob, updateStatus }) {
  return (
    <div className="job-list">
      {jobs.map(job => (
        <JobItem key={job.id} job={job} deleteJob={deleteJob} updateStatus={updateStatus} />
      ))}
    </div>
  );
}

export default JobList;