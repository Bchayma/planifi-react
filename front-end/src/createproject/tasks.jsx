// import React, { useState } from 'react';
// import CreateTaskModal from './createtask';

// const ParentComponent = () => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [tasks, setTasks] = useState([]);
//     const members = ['John', 'Sarah', 'Ali']; // Liste des membres disponibles

//     const handleTaskCreate = (newTask) => {
//         setTasks([...tasks, newTask]); // Ajouter une nouvelle tâche
//     };

//     return (
//         <div style={{ paddingTop: '50px', textAlign: 'center' }}>
//             <button
//                 onClick={() => setIsModalOpen(true)}
//                 style={{
//                     padding: '10px 20px',
//                     backgroundColor: '#4CAF50',
//                     color: 'white',
//                     border: 'none',
//                     borderRadius: '4px',
//                     cursor: 'pointer',
//                 }}
//             >
//                 Créer une Tâche
//             </button>
//             <CreateTaskModal
//                 isOpen={isModalOpen}
//                 onClose={() => setIsModalOpen(false)}
//                 onTaskCreate={handleTaskCreate}
//                 members={members}
//             />
//              <h3 style={{ marginTop: '30px' }}>Liste des Tâches :</h3>
//             {/*<ul>
//                 {tasks.map((task, index) => (
//                     <li key={index} style={{ marginBottom: '10px' }}>
//                         {task.title} (Assigné à : {task.member}, Date limite : {task.dueDate})
//                     </li>
//                 ))}
//             </ul> */}
//         </div>
//     );
// };

// export default ParentComponent;


//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [tasks, setTasks] = useState([]);
//   const members = ['John', 'Sarah', 'Ali']; // Liste des membres disponibles

//   const handleTaskCreate = (newTask) => {
//     setTasks([...tasks, newTask]); // Ajouter une nouvelle tâche
//   };

//   return (
//     <div style={{ paddingTop: '50px', textAlign: 'center' }}>
//       <button
//         onClick={() => setIsModalOpen(true)}
//         style={{
//           padding: '10px 20px',
//           backgroundColor: '#4CAF50',
//           color: 'white',
//           border: 'none',
//           borderRadius: '4px',
//           cursor: 'pointer',
//         }}
//       >
//         Créer une Tâche
//       </button>

//       {/* Modal pour créer une tâche */}
//       <CreateTaskModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onTaskCreate={handleTaskCreate}
//         members={members}
//       />

//       <h3 style={{ marginTop: '30px' }}>Liste des Tâches :</h3>
//       <ul>
//         {tasks.map((task, index) => (
//           <li key={index} style={{ marginBottom: '10px' }}>
//             {task.title} (Assigné à : {task.member}, Date limite : {task.dueDate})
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default ParentComponent;


import React, { useState } from 'react';
import CreateTask from './createtask';
import './styles/task.css' // Assurez-vous d'importer le composant CreateTask

const ParentComponent = () => {
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false); // État pour contrôler l'ouverture du popup

  // Ouvrir le modal
  const openCreateProjectModal = () => {
    setIsCreateProjectOpen(true);
  };

  // Fermer le modal
  const closeCreateProjectModal = () => {
    setIsCreateProjectOpen(false);
  };

  return (
    <div style={{ paddingTop: '50px', textAlign: 'center' }}>
      {/* Bouton pour ouvrir le modal */}
      <button
        onClick={openCreateProjectModal}
        style={{
          padding: '10px 20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Créer une Tâche
      </button>

      {/* Afficher CreateTask en modal si isCreateProjectOpen est vrai */}
      {isCreateProjectOpen && (
        <div className="modal" onClick={closeCreateProjectModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <CreateTask />
            <button className="close-btn" onClick={closeCreateProjectModal}>
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParentComponent;
