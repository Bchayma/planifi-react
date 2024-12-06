// ModalBackground.jsx
import React from 'react';
import '../styles//ModalBackground.css'; // Ajouter le style pour l'overlay sombre

const ModalBackground = ({ children, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default ModalBackground;
