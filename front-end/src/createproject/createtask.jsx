// import React, { useState } from 'react';
// import axios from '../../utils/HandleApi';



// const CreateTaskModal = ({ isOpen, onClose, onTaskCreate, members }) => {
//     const [task, setTask] = useState({
//         title: '',
//         description: '',
//         member: '',
//         dueDate: '',
//         status: 'Not Started',
//     });

//     const handleChange = (e) => {
//         setTask({ ...task, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         if (task.title.trim() && task.member && task.dueDate) {
//             onTaskCreate(task); // Passer la tâche au parent via une fonction
//             setTask({ title: '', description: '', member: '', dueDate: '', status: 'Not Started' }); // Réinitialiser le formulaire
//             onClose(); // Fermer la pop-up
//         } else {
//             alert('Veuillez remplir tous les champs obligatoires.');
//         }
//     };

//     if (!isOpen) return null; // Ne pas afficher si `isOpen` est `false`

//     return (
//         <div style={styles.overlay}>
//             <div style={styles.modal}>
//                 <h2>Créer une Tâche</h2>
//                 <form onSubmit={handleSubmit}>
//                     <div style={styles.formGroup}>
//                         <label>Titre *</label>
//                         <input
//                             type="text"
//                             name="title"
//                             value={task.title}
//                             onChange={handleChange}
//                             required
//                             style={styles.input}
//                         />
//                     </div>
//                     <div style={styles.formGroup}>
//                         <label>Description</label>
//                         <textarea
//                             name="description"
//                             value={task.description}
//                             onChange={handleChange}
//                             style={styles.textarea}
//                         />
//                     </div>
//                     <div style={styles.formGroup}>
//                         <label>Assigner à *</label>
//                         <select
//                             name="member"
//                             value={task.member}
//                             onChange={handleChange}
//                             required
//                             style={styles.select}
//                         >
//                             <option value="">Sélectionner un membre</option>
//                             {members.map((member, index) => (
//                                 <option key={index} value={member}>
//                                     {member}
//                                 </option>
//                             ))}
//                         </select>
//                     </div>
//                     <div style={styles.formGroup}>
//                         <label>Date limite *</label>
//                         <input
//                             type="date"
//                             name="dueDate"
//                             value={task.dueDate}
//                             onChange={handleChange}
//                             required
//                             style={styles.input}
//                         />
//                     </div>
//                     <div style={styles.buttons}>
//                         <button type="button" onClick={onClose} style={styles.cancelButton}>
//                             Annuler
//                         </button>
//                         <button type="submit" style={styles.submitButton}>
//                             Ajouter la tâche
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// const styles = {
//     overlay: {
//         position: 'relative',
//         top: 100,
//         left: 0,
//         width: '100%',
//         height: '100%',
//         backgroundColor: 'rgba(0, 0, 0, 0.5)',
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         zIndex: 1000,
//     },
//     modal: {
//         backgroundColor: 'white',
//         borderRadius: '8px',
//         padding: '20px',
//         width: '400px',
//         boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
//     },
//     formGroup: {
//         marginBottom: '15px',
//     },
//     input: {
//         width: '100%',
//         padding: '10px',
//         marginTop: '5px',
//         borderRadius: '4px',
//         border: '1px solid #ccc',
//     },
//     textarea: {
//         width: '100%',
//         padding: '10px',
//         marginTop: '5px',
//         borderRadius: '4px',
//         border: '1px solid #ccc',
//         height: '80px',
//     },
//     select: {
//         width: '100%',
//         padding: '10px',
//         marginTop: '5px',
//         borderRadius: '4px',
//         border: '1px solid #ccc',
//     },
//     buttons: {
//         display: 'flex',
//         justifyContent: 'space-between',
//     },
//     cancelButton: {
//         backgroundColor: '#f44336',
//         color: 'white',
//         border: 'none',
//         borderRadius: '4px',
//         padding: '10px 15px',
//         cursor: 'pointer',
//     },
//     submitButton: {
//         backgroundColor: '#4CAF50',
//         color: 'white',
//         border: 'none',
//         borderRadius: '4px',
//         padding: '10px 15px',
//         cursor: 'pointer',
//     },
// };

// export default CreateTaskModal;
// import React, { useState } from 'react';
// import './task.css'

// const CreateTask = () => {
//   const [task, setTask] = useState({
//     title: '',
//     type: '',
//     description: '',
//     member: '',
//     project: '',
//     status: 'To Do',
//     dueDate: '',
//   });

//   const [users, setUsers] = useState(['Alice', 'Bob', 'Charlie']); // Liste des utilisateurs (manuellement ajoutée pour l'exemple)
//   const [projects, setProjects] = useState(['Project A', 'Project B']); // Liste des projets (manuellement ajoutée pour l'exemple)

//   // Gestion des changements dans le formulaire
//   const handleChange = (e) => {
//     setTask({ ...task, [e.target.name]: e.target.value });
//   };

//   // Soumission du formulaire
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Tâche créée :', task);
//     alert('Tâche créée avec succès');
//     setTask({
//       title: '',
//       type: '',
//       description: '',
//       member: '',
//       project: '',
//       status: 'To Do',
//       dueDate: '',
//     });
//   };

//   return (
//     <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', width: '700px' }}>
//       <h1>Créer une Tâche</h1>
//       <form onSubmit={handleSubmit}>
//         {/* Sélecteur des utilisateurs */}
//         <div>
//           <label>Membre</label>
//           <select name="member" value={task.member} onChange={handleChange} required>
//             <option value="">Sélectionner un membre</option>
//             {users.map((user, index) => (
//               <option key={index} value={user}>
//                 {user}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Sélecteur des projets */}
//         <div>
//           <label>Projet</label>
//           <select name="project" value={task.project} onChange={handleChange} required>
//             <option value="">Sélectionner un projet</option>
//             {projects.map((project, index) => (
//               <option key={index} value={project}>
//                 {project}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Champ pour le titre de la tâche */}
//         <div>
//           <label>Titre</label>
//           <input
//             type="text"
//             name="title"
//             value={task.title}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         {/* Champ pour la description */}
//         <div>
//           <label>Description</label>
//           <textarea
//             name="description"
//             value={task.description}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         {/* Champ pour la date d'échéance */}
//         <div>
//           <label>Date d'échéance</label>
//           <input
//             type="date"
//             name="dueDate"
//             value={task.dueDate}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         {/* Bouton de soumission */}
//         <button type="submit" style={{ padding: '10px', backgroundColor: '#4CAF50', color: 'white' }}>
//           Créer la tâche
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreateTask;


// import React, { useState } from 'react';
// import '../styles/task.css';

// const CreateTask = ({ openModal }) => {  // Reçois openModal comme prop
//   const [task, setTask] = useState({
//     title: '',
//     type: '',
//     description: '',
//     member: '',
//     project: '',
//     status: 'To Do',
//     dueDate: '',
//   });

//   const [users, setUsers] = useState(['Alice', 'Bob', 'Charlie']);
//   const [projects, setProjects] = useState(['Project A', 'Project B']);

//   // Gestion des changements dans le formulaire
//   const handleChange = (e) => {
//     setTask({ ...task, [e.target.name]: e.target.value });
//   };
//   const openCreateProjectModal = () => {
//     setIsCreateProjectOpen(true);
//   };
//   const closeCreateProjectModal = () => {
//     setIsCreateProjectOpen(false);
//   };
//   const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false); 


//   // Soumission du formulaire
//   // const handleSubmit = (e) => {
//   //   e.preventDefault();
//   //   console.log('Tâche créée :', task);
//   //   alert('Tâche créée avec succès');
//   //   setTask({
//   //     title: '',
//   //     type: '',
//   //     description: '',
//   //     member: '',
//   //     project: '',
//   //     status: 'To Do',
//   //     dueDate: '',
//   //   });
//   // };
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Tâche créée :', task);
//     alert('Tâche créée avec succès');
//     // Réinitialiser le formulaire
//     setTask({
//       title: '',
//       type: '',
//       description: '',
//       member: '',
//       project: '',
//       status: 'To Do',
//       dueDate: '',
//     });
//     // ouvre la modal après la soumission
 
//   };

//   return (
//     <div className="create-task-form">
//       <h1>Créer une Tâche</h1>
//       <form onSubmit={handleSubmit}>
//         <div className="input-item">
//           <label>Membre</label>
//           <select name="member" value={task.member} onChange={handleChange} required>
//             <option value="">Sélectionner un membre</option>
//             {users.map((user, index) => (
//               <option key={index} value={user}>
//                 {user}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="input-item">
//           <label>Projet</label>
//           {/* <select name="project" value={task.project} onChange={handleChange} required>
//             <option value="">Sélectionner un projet</option>
//             {projects.map((project, index) => (
//               <option key={index} value={project}>
//                 {project}
//               </option>
//             ))}
//           </select> */}
//           <input
//                   type="text"
//                   name="titleproject"
//                   value={project.title}
//                   onChange={handleProjectChange}
//                   placeholder="Titre du projet"
//                   required
//               />
//         </div>

//         <div className="input-item">
//           <label>Titre</label>
//           <input
//             type="text"
//             name="title"
//             value={task.title}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="input-item">
//           <label>Description</label>
//           <textarea
//             name="description"
//             value={task.description}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <label>Project Type</label>
//                         <input
//                             type="text"
//                             name="type"
//                             value={project.type}
//                             onChange={handleProjectChange}
//                             placeholder="Type du projet (ex: Web, Mobile)"
//                             required
//                         />

//         <div className="input-item">
//           <label>Date d'échéance</label>
//           <input
//             type="date"
//             name="dueDate"
//             value={task.dueDate}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         {/* <button type="submit" className="submit-btn">
//           Créer la tâche
//         </button> */}
//         <button
//   type="submit"
//   className="submit-btn"
//   onClick={(e) => { 
//     e.preventDefault();  // Empêche le comportement par défaut du formulaire
//     openCreateProjectModal();  // Ouvre la modal
//     handleSubmit(e);  // Appelle handleSubmit pour soumettre le formulaire
//   }}
// >
//   Ajouter
// </button>

//       </form>
//     </div>
//   );
// };

// export default CreateTask;


// import React, { useState } from 'react';
// import '../styles/task.css';
// import axios from '../../utils/HandleApi';


// const CreateTask = ({ closeModal  }) => {
//   const [task, setTask] = useState({
//     title: '',
//     type: '',
//     description: '',
//     member: '',
//     project: '',
//     status: 'To Do',
//     dueDate: '',
//   });

//   const [users] = useState(['Alice', 'Bob', 'Charlie']);
//   const [projects] = useState(['Project A', 'Project B']);

//   const handleChange = (e) => {
//     setTask({ ...task, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     console.error('Handle submit called');
//     e.preventDefault();
//     console.log('Form submitted');
//     // Prépare les données à envoyer
//     const payload = { ...task };
  
//     try {
//       const response = await axios.post('http://localhost:5000/tasks', payload);
//       alert('Tâche créée avec succès !');
      
//       // Réinitialise le formulaire après succès
//       setTask({
//         title: '',
//         type: '',
//         description: '',
//         member: '',
//         project: '',
//         status: 'To Do',
//         dueDate: '',
//       });
  
//       // Fermer le modal après la création de la tâche
//     } catch (error) {
//       console.error(
//         'Erreur lors de la création de la tâche:',
//         error.response ? error.response.data : error.message
//       );
//       alert('Erreur lors de la création de la tâche.');
//     }
//   };
  


  
//   return (
//     <div className="create-task-form">
//       <h1>Créer une Tâche</h1>
//       <form onSubmit={handleSubmit}>
//         <div className="input-item">
//           <label>Membre</label>
//           <select name="member" value={task.member} onChange={handleChange} required>
//             <option value="">Sélectionner un membre</option>
//             {users.map((user, index) => (
//               <option key={index} value={user}>
//                 {user}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="input-item">
//           <label>Projet</label>
//           <input
//             type="text"
//             name="project"
//             value={task.project}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="input-item">
//           <label>Titre</label>
//           <input
//             type="text"
//             name="title"
//             value={task.title}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="input-item">
//           <label>Description</label>
//           <textarea
//             name="description"
//             value={task.description}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="input-item">
//           <label>Type</label>
//           <input
//             type="text"
//             name="type"
//             value={task.type}
//             onChange={handleChange}
//             placeholder="Type de tâche"
//             required
//           />
//         </div>

//         <div className="input-item">
//           <label>Date d'échéance</label>
//           <input
//             type="date"
//             name="dueDate"
//             value={task.dueDate}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <button type="submit" className="submit-btn">
//           Ajouter
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreateTask;
import React, { useState, useEffect } from 'react';
import './styles/task.css';
import axios from '../utils/HandleApi';

const CreateTask = ({ addTask, closeModal , project }) => {
    const [error, setError] = useState(null);
    const [task, setTask] = useState({
        title: '',
        type: '',
        description: '',
        member: '',
        project: project._id, 
        status: 'To Do',
        dueDate: '',
    });

    const [users, setUsers] = useState([]); 
    const fetchUsers = async () => {
        try {
          const response = await axios.get('/users'); // Appel à l'API
          setUsers(response.data); // Met à jour l'état avec les données
        } catch (error) {
          setError(error.response?.data?.message || 'Erreur lors de la récupération des utilisateurs');
        }
      };
       // Appelle fetchUsers lorsque le composant est monté
  useEffect(() => {
    fetchUsers();
  }, []);


    const handleChange = (e) => {
        setTask({ ...task, [e.target.name]: e.target.value });
    };

    // const handleSubmit = async () => {
    //     const payload = { ...task };
    //     try {
            
    //         alert('Tâche créée avec succès !');
    //         addTask(payload); // Ajouter la tâche dans le parent
    //         setTask({
    //             title: '',
    //             type: '',
    //             description: '',
    //             member: '',
    //             project: '',
    //             status: 'To Do',
    //             dueDate: '',
    //         });
    //         closeModal(); // Fermer la modal
    //     } catch (error) {
    //         console.error('Erreur lors de la création de la tâche:', error.response ? error.response.data : error.message);
    //         alert('Erreur lors de la création de la tâche.');
    //     }
    // };
    const handleSubmit = () => {
        // Prépare les données à transmettre au parent
        const payload = { ...task };
        addTask(payload); // Appelle la fonction du parent pour transmettre la tâche
        alert('Tâche ajoutée avec succès au projet en cours !');
        
        // Réinitialise le formulaire après ajout
        setTask({
            title: '',
            type: '',
            description: '',
            member: '',
            project: '', // Garde l'ID du projet en cours
            status: 'To Do',
            dueDate: '',
        });
    
        closeModal(); // Ferme la modal si nécessaire
    };
    

    return (
        <div className="create-task-form">
            
            <h1>Create a task</h1>
            <div>
            <div className='section1'>
                <div className="input-item">
                    <label>Member</label>
                    <select name="member" value={task.member} onChange={handleChange} required>
                    <option value="">Choose a member</option>
            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.fname} {user.lname}
              </option>
            ))}
                    </select>
                </div>

                <div className="input-item">
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={task.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                </div>
                <div className="input-item">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={task.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-item">
                    <label>Type</label>
                    <input
                        type="text"
                        name="type"
                        value={task.type}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-item">
                    <label>Due Date</label>
                    <input
                        type="date"
                        name="dueDate"
                        value={task.dueDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="button" className="submit-btn" onClick={handleSubmit}>
                    Add task
                </button>
            </div>
        </div>
    );
};

export default CreateTask;
