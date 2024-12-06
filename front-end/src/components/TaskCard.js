import React from "react";
import PropTypes from "prop-types";
import "./TaskCard.css";

const TaskCard = ({ title, project, status, dueDate,description, onRemove, onClick }) => {
  const formattedDueDate = dueDate ? new Date(dueDate).toLocaleDateString() : "No due date set";

  // Truncate the description
  const truncatedDescription =
    description.length > 45 ? `${description.substring(0, 45)}...` : description;

  return (
    <div className="task-card" onClick={onClick}>
      {status === "completed" && (
        <button
          className="task-remove-btn"
          onClick={onRemove}
          aria-label="Remove Task"
        >
          &times;
        </button>
      )}
      <div className="task-header">
        <h3 className="task-title">{title || "Untitled Task"}</h3>
        <span className="task-due-date">{formattedDueDate}</span>
      </div>
      <p className="task-description">{truncatedDescription}</p>
      <p className="task-project">
        <strong>Project:</strong> {project || "Unassigned"}
      </p>
      <div className="task-status">
        <span>Status: </span>
        <span className={status === "Completed" ? "status-completed" : "status-to-do"}>
          {status === "Completed" ? "Completed" : "To Do"}
        </span>
      </div>
    </div>
    
  );
  
};

TaskCard.propTypes = {
  title: PropTypes.string,
  project: PropTypes.string,
  status: PropTypes.oneOf(["completed", "TO DO"]),
  dueDate: PropTypes.string,
  description: PropTypes.string,
  onRemove: PropTypes.func,
  onClick: PropTypes.func.isRequired, // Ensure onClick is a required function
};

TaskCard.defaultProps = {
  title: "Untitled Task",
  project: "Unassigned",
  status: "TO DO",
  dueDate: "",
  description: "No description provided.",
  onRemove: () => {},
};


export default TaskCard;
