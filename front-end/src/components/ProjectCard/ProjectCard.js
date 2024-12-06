import React from "react";
import PropTypes from "prop-types";
import "./ProjectCard.css";

const ProjectCard = ({ title, description, members, progress }) => {
  console.log(members); // Check if this is an array and contains the expected data

  // Ensure members is an array and progress is within valid range
  const safeMembers = Array.isArray(members) ? members : [];
  const safeProgress = Math.max(0, Math.min(progress, 100)); // Clamp between 0 and 100

  return (
    <div className="project-card">
      <h3 className="project-title">{title || "Untitled Project"}</h3>
      <p className="project-description">{description || "No description provided."}</p>
      <div className="project-members">
        {/* <strong>Members:</strong>{" "}
        {safeMembers.length > 0 ? safeMembers.join(", ") : "No members available"} */}
        <strong>Members:</strong>
        {safeMembers.length > 0 ? (
          <ul>
            {safeMembers.map((member, index) => (
              <li key={index}>
                {member.fname} {member.lname} ({member.email})
              </li>
            ))}
          </ul>
        ) : (
          "No members available"
        )}
      </div>
      <div className="project-progress">
        <strong>Progress:</strong> {safeProgress}%
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${safeProgress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

// Default props for safety
ProjectCard.defaultProps = {
  title: "Untitled Project",
  description: "No description provided.",
  members: [],
  progress: 0,
};

// Prop type validation
ProjectCard.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  members: PropTypes.arrayOf(PropTypes.string),
  progress: PropTypes.number,
  dueDate: PropTypes.string,
};

export default ProjectCard;
