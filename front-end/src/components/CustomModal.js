
import React, { useEffect } from "react";
import "./styles/Modal.css";

const CustomModal = ({ isOpen, onClose, children }) => {
  const handleOverlayClick = (e) => {
    // Close modal if the click is on the overlay (outside the modal content)
    if (e.target.className === "modal-overlay") {
      onClose();
    }
  };

  useEffect(() => {
    const handleEscapeKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscapeKey);
    return () => document.removeEventListener("keydown", handleEscapeKey);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>
        &times;
        </button>
        {children}
      </div>
    </div>
  );
};

export default CustomModal;