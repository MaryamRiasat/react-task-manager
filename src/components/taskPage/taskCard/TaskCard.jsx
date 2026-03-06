import React from 'react';
import { FiEdit2, FiTrash2, FiCalendar, FiTag } from 'react-icons/fi';
import { LuCircle } from "react-icons/lu"; 

const TaskCard = ({ task, onDelete, onEdit }) => {
  const handleDelete = () => {
    const isConfirmed = window.confirm("Are you sure you want to delete this task?");
    if (isConfirmed) {
      onDelete(task.id);
    }
  };
  return (
    
    <div className="task-card-item yellow-border"> 
      <div className="task-card-main">
        <div className="task-card-left">
          <LuCircle className="task-check-icon" />
          <div className="task-text-info">
            <h3 className="task-card-title">{task.title}</h3>
            <p className="task-card-desc">{task.desc || 'No description'}</p>
            
            <div className="task-card-footer">
             
              <div className="priority-tag">
                 <FiTag size={12}/> {task.priority}
              </div>
              {task.date && (
                <div className="date-tag">
                  <FiCalendar size={12}/> {task.date}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="task-card-actions">
          <FiEdit2 className="task-action-button edit-btn"
          onClick={onEdit} />
          <FiTrash2 
            className="task-action-btn delete-btn" 
          onClick={handleDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default TaskCard;