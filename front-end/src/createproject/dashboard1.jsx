// const Dashboard = () => {
//     return (
//         <div>
//           <h1>Dashboard</h1>
//           <p>Contenu du tableau de bord</p>
//         </div>
//     );
// }

// export default Dashboard;
import './dashboard1.css'
import React, { useState } from 'react';
import Createproject from './CreateProject.jsx'; // Importer le composant Createproject
import CreateNewTask from './createnewtask.jsx';

const Dashboard = () => {
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false); // État pour contrôler l'ouverture du popup

  const openCreateProjectModal = () => {
    setIsCreateProjectOpen(true);
    console.log("model ouvert");
    console.log("isCreateProjectOpen:", isCreateProjectOpen); // Ouvrir le modal
  };

  const closeCreateProjectModal = () => {
    setIsCreateProjectOpen(false); 
    console.log("model ferme"); // Fermer le modal
  };
  const [isCreateProjectOpen1, setIsCreateProjectOpen1] = useState(false); // État pour contrôler l'ouverture du popup

  const openCreateProjectModal1 = () => {
    setIsCreateProjectOpen1(true); // Ouvrir le modal
  };

  const closeCreateProjectModal1 = () => {
    setIsCreateProjectOpen1(false); // Fermer le modal
  };

  return (
    // <div>
    //   <h1>Dashboard</h1>
    //   <p>Contenu du tableau de bord</p>
      
    //   {/* Bouton pour ouvrir le modal */}
    //   <button onClick={openCreateProjectModal}>Créer un Projet</button>

    //   {/* Afficher Createproject en modal si isCreateProjectOpen est vrai */}
    //   {isCreateProjectOpen && (
    //     <div className="modal">
    //       <div className="modal-content">
    //         <Createproject />
    //         <button onClick={closeCreateProjectModal}>Fermer</button>
    //       </div>
    //     </div>
    //   )}
    // </div>
    <div>
    <h1>Dashboard</h1>
    <p>Contenu du tableau de bord</p>
    
    {/* Bouton pour ouvrir le modal */}
    <button onClick={openCreateProjectModal}>Créer un Projet</button>
    
    

    {/* Afficher CreateProject en modal si isCreateProjectOpen est vrai */}
    {isCreateProjectOpen && (
   <div className="mymodal" onClick={closeCreateProjectModal}>
     <div className="mymodal-content" onClick={(e) => e.stopPropagation()}>
       <Createproject closeModal={closeCreateProjectModal} />
       <button className="b1" onClick={closeCreateProjectModal}>Fermer</button>
     </div>
   </div>
 )}

    {/* Bouton pour ouvrir le modal */}
    <button onClick={openCreateProjectModal1}>Créer une tache</button>

    {/* Afficher CreateProject en modal si isCreateProjectOpen est vrai */}
    {isCreateProjectOpen1 && (
      <div className="mymodal" onClick={closeCreateProjectModal1}>
        <div className="mymodal-content" onClick={(e) => e.stopPropagation()}>
        <CreateNewTask closeModal={closeCreateProjectModal1} />
          <button className="b1" onClick={closeCreateProjectModal1}>Fermer</button>
        </div>
      </div>
    )}
  </div>
  );
}

export default Dashboard;
