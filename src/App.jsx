import React, { useState, useEffect } from 'react';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import './styles/app.css';

function App() {
  const [jobs, setJobs] = useState(() => JSON.parse(localStorage.getItem('jobs')) || []);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const addJob = (job) => setJobs([...jobs, { ...job, id: Date.now() }]);
  const deleteJob = (id) => setJobs(jobs.filter(job => job.id !== id));
  const updateStatus = (id, status) => {
    setJobs(jobs.map(job => job.id === id ? { ...job, status } : job));
  };

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>
      <button className="theme-toggle" onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
      <JobForm addJob={addJob} />
      <JobList jobs={jobs} deleteJob={deleteJob} updateStatus={updateStatus} />
    </div>
  );
}

export default App;