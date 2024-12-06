import React from 'react';
import PropTypes from 'prop-types';
import './TaskDetailsPopup.css';

const TaskDetailsPopup = ({ task, onClose, onMarkAsDone, onMarkAsInProgress }) => {
  return (
    <div className="task-details-popup">
      <div className="task-popup-content">
        <button className="close-btn" onClick={onClose}>&times;</button>
        <h2>{task.title}</h2>
        <p><strong>Project:</strong> {task.project?.title || "No Project Assigned"}</p>
        <p><strong>Status:</strong> {task.status}</p>
        <p><strong>Due Date:</strong> {new Date(task.dueDate).toLocaleDateString()}</p>
        <strong >Description:</strong> 
        <p className='desc'>{task.description}</p>

        <div className="popup-buttons" align="center ">
          <button className="task-completed-btn" onClick={onMarkAsDone}>
            Mark as Done
          </button>
          <button className="task-in-progress-btn" onClick={onMarkAsInProgress}>
            Still Working on It
          </button>
        </div>
      </div>
    </div>
  );
};

TaskDetailsPopup.propTypes = {
  task: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  onMarkAsDone: PropTypes.func.isRequired,
  onMarkAsInProgress: PropTypes.func.isRequired,
};

export default TaskDetailsPopup;
