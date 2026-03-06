import React, { useState } from 'react';
import { priorityOptions } from '../TaskData';

const TaskForm = ({ onClose, onAddTask }) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('medium');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask({ title, desc, priority, date });
  };

  return (
    <div className="form-absolute-wrapper">
      <section className="add-task-container">
        <div className="form-card">
          <h2 className="form-title">Create New Task</h2>
          <form className="task-form" onSubmit={handleSubmit}>
            <input 
              type="text" placeholder="Task title *" className="form-input" required 
              value={title} onChange={(e) => setTitle(e.target.value)}
            />
            <textarea 
              placeholder="Description (optional)" className="form-textarea" 
              value={desc} onChange={(e) => setDesc(e.target.value)}
            />
            
            <div className="form-row-grid">
              <div className="form-group">
                <label>Priority</label>
                <select className="form-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                  {priorityOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <input type="date" className="form-input-date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>

            <div className="form-actions-flex">
              <button type="submit" className="add-task-submit-btn">Add Task</button>
              <button type="button" className="cancel-task-btn" onClick={onClose}>Cancel</button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default TaskForm;