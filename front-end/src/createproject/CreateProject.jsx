// // import React, { useState } from 'react';
// // import { TextField, Button, Box } from '@mui/material'; // Utilisation des composants MUI

// // // const CreateProjectForm = () => {
// // //   // State pour les champs du formulaire
// // //   const [projectName, setProjectName] = useState('');
// // //   const [projectDescription, setProjectDescription] = useState('');
// // //   const [startDate, setStartDate] = useState('');
// // //   const [endDate, setEndDate] = useState('');

// // //   // Fonction pour gérer la soumission du formulaire
// // //   const handleSubmit = (event) => {
// // //     event.preventDefault();
// // //     // Ici, vous pouvez envoyer les données à un serveur ou les traiter localement
// // //     console.log('Nom du projet:', projectName);
// // //     console.log('Description:', projectDescription);
// // //     console.log('Date de début:', startDate);
// // //     console.log('Date de fin:', endDate);

// // //     // Réinitialisation du formulaire
// // //     setProjectName('');
// // //     setProjectDescription('');
// // //     setStartDate('');
// // //     setEndDate('');
// // //   };

// // //   return (
// // //     <Box
// // //       component="form"
// // //       onSubmit={handleSubmit}
// // //       display="flex"
// // //       flexDirection="column"
// // //       alignItems="center"
// // //       padding="20px"
// // //       width="100%"
// // //       maxWidth="500px"
// // //       margin="0 auto"
// // //     >
// // //       <h2>Créer un Nouveau Projet</h2>

// // //       {/* Nom du projet */}
// // //       <TextField
// // //         label="Nom du projet"
// // //         variant="outlined"
// // //         value={projectName}
// // //         onChange={(e) => setProjectName(e.target.value)}
// // //         required
// // //         fullWidth
// // //         margin="normal"
// // //       />

// // //       {/* Description du projet */}
// // //       <TextField
// // //         label="Description"
// // //         variant="outlined"
// // //         value={projectDescription}
// // //         onChange={(e) => setProjectDescription(e.target.value)}
// // //         multiline
// // //         rows={4}
// // //         required
// // //         fullWidth
// // //         margin="normal"
// // //       />

// // //       {/* Date de début */}
// // //       <TextField
// // //         label="Date de début"
// // //         type="date"
// // //         variant="outlined"
// // //         value={startDate}
// // //         onChange={(e) => setStartDate(e.target.value)}
// // //         required
// // //         fullWidth
// // //         margin="normal"
// // //         InputLabelProps={{
// // //           shrink: true,
// // //         }}
// // //       />

// // //       {/* Date de fin */}
// // //       <TextField
// // //         label="Date de fin"
// // //         type="date"
// // //         variant="outlined"
// // //         value={endDate}
// // //         onChange={(e) => setEndDate(e.target.value)}
// // //         required
// // //         fullWidth
// // //         margin="normal"
// // //         InputLabelProps={{
// // //           shrink: true,
// // //         }}
// // //       />

// // //       {/* Bouton de soumission */}
// // //       <Button
// // //         type="submit"
// // //         variant="contained"
// // //         color="primary"
// // //         fullWidth
// // //         style={{ marginTop: '20px' }}
// // //       >
// // //         Créer le projet
// // //       </Button>
// // //     </Box>
// // //   );
// // // };

// // // export default CreateProjectForm;
// // import axios from '../../utils/HandleApi'
// // const CreateProject = () => {
// //     // État pour les informations du projet
// //     const [project, setProject] = useState({
// //       title: '',
// //       type: '',
// //       description: '',
// //       startDate: '',
// //       endDate: '',
// //     });
  
// //     // État pour les tâches du projet
    
// //     const [task, setTask] = useState([]);
// //     const [taskInput, setTaskInput] = useState('');
  
// //     // Gestion des modifications dans les champs du formulaire projet
// //     const handleProjectChange = (e) => {
// //       setProject({ ...project, [e.target.name]: e.target.value });
// //     };
  
// //     // Gestion des modifications dans les champs des tâches
// //     const handleTaskChange = (e) => {
// //       setTaskInput(e.target.value);
// //     };
  
// //     // Ajouter une tâche à la liste
// //     const addTask = (e) => {
// //       e.preventDefault();
// //       if (task.title && task.description && task.deadline) {
// //         setTask([...task, task]);
// //         setTask({ title: '' }); // Réinitialiser le formulaire des tâches
// //       }
// //     };
  
// //     // Supprimer une tâche
// //     const removeTask = (index) => {
// //       const updatedTasks = tasks.filter((_, i) => i !== index);
// //       setTask(updatedTasks);
// //     };
  
// //     // Soumettre le projet avec les tâches
// //     // const handleSubmit = async (e) => {
// //     //   e.preventDefault();
// //     //   const payload = { ...project, tasks };
// //     //   console.log('Payload:', payload);
// //     //   // Envoyer les données au backend ici avec fetch ou Axios
// //     // };

// //     const handleSubmit = async (e) => {
// //       e.preventDefault();
// //       const payload = { ...project, task }; // Préparer les données du formulaire
      
// //       try {
// //           // const response = await axios.post('/projects', payload); // POST vers votre backend
// //           const response = await axios.post('/projects', payload, );
// //           console.log('Projet créé avec succès :', response.data);
// //           alert('Projet créé avec succès !');
// //           // Réinitialiser le formulaire
// //           setProject({
// //               title: '',
// //               type: '',
// //               name: '',
// //               description: '',
// //               startDate: '',
// //               endDate: '',
// //           });
// //           setTask([]);
// //       } catch (error) {

// //         console.error("Erreur lors de la création du projet:", error.response ? error.response.data : error.message);
// //           alert('Erreur lors de la création du projet.');
// //       }
// //   };


    

// //     const handleAddTask = () => {
// //         if (taskInput.trim()) {
// //           setTask([...task, { title: taskInput.trim()}]);
// //           setTaskInput(""); // Réinitialise le champ après l'ajout
// //         }
// //       };
// //       const handleDeleteTask = (index) => {
// //         setTask(task.filter((_, i) => i !== index));
// //       };
    
    
  
// //     return (
// //       <div style={{ padding: '20px',display: 'flex',
// //         width:'700px',position:'relative',top:'50px', left:'400px' , flexDirection: 'column',  }}>
// //         <h1>Créer un Projet</h1>
// //         {/* Formulaire pour les informations du projet */}
// //         <form onSubmit={handleSubmit}>
// //             <div style={{display:'flex',justifyContent: 'space-between'}}>
// //             <div>
// //           <h4>Project title</h4>
// //           <input
// //             type="text"
// //             name="title"
// //             placeholder="Titre du projet"
// //             value={project.title}
// //             onChange={handleProjectChange}
// //             required
// //             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
// //           /></div>
// //           <div>
// //           <h4>Project type</h4>
// //           <input
// //             type="text"
// //             name="type"
// //             placeholder="Type du projet (e.g., Web, Mobile, Data)"
// //             value={project.type}
// //             onChange={handleProjectChange}
// //             required
// //             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
// //           /></div>
// //           </div>
// //           <h4>Description</h4>
// //           <textarea
// //             name="description"
// //             placeholder="Description"
// //             value={project.description}
// //             onChange={handleProjectChange}
// //             required
// //             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '700px', height: '100px' }}
// //           /><div style={{display:'flex',justifyContent: 'space-between'}}><div >
// //           <h4>Date debut</h4>
// //           <input
// //             type="date"
// //             name="startDate"
// //             value={project.startDate}
// //             onChange={handleProjectChange}
// //             required
// //             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
// //           /></div>
// //           <div>
// //           <h4>date fin</h4>
// //           <input
// //             type="date"
// //             name="endDate"
// //             value={project.endDate}
// //             onChange={handleProjectChange}
// //             required
// //             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
// //           /></div></div>
          
  
          
  
// //           {/* Section des tâches */}
// //       <div
// //         style={{
// //           background: "white",
// //           padding: "20px",
// //           borderRadius: "8px",
// //           boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
// //           width: "600px",
// //           margin:"30px",
// //         }}
// //       >
// //         <h2>Ajouter des Tâches</h2>
// //         <div style={{ display: "flex", marginBottom: "15px", }}>
// //           <input
// //             type="text"
// //             placeholder="Nom de la tâche"
// //             value={taskInput}
// //             // onChange={(e) => setTaskInput(e.target.value)}
// //             onChange={handleTaskChange}
// //             style={{
// //               flex: 1,
// //               padding: "10px",
// //               marginRight: "10px",
// //             }}
// //           />
// //           <button
// //             type="button"
// //             onClick={handleAddTask}
// //             style={{
// //               padding: "10px",
// //               backgroundColor: "rgb(173, 136, 198)",
// //               color: "white",
// //               border: "none",
// //               borderRadius: "4px",
// //               cursor: "pointer",
// //             }}
// //           >
// //             Ajouter
// //           </button>
// //         </div>
// //         <h3>Liste des Tâches</h3>
// //         <ul>
// //           {task.map((task, index) => (
// //             <li
// //               key={index}
// //               style={{
// //                 display: "flex",
// //                 justifyContent: "space-between",
// //                 marginBottom: "10px",
// //                 padding: "10px",
// //                 background: "#f9f9f9",
// //                 borderRadius: "4px",
                
// //               }}
// //             >
// //               {task}
// //               <button
// //                 onClick={() => handleDeleteTask(index)}
// //                 style={{
// //                   padding: "5px 10px",
// //                   backgroundColor: "red",
// //                   color: "white",
// //                   border: "none",
// //                   borderRadius: "4px",
// //                   cursor: "pointer",
// //                 }}
// //               >
// //                 Supprimer
// //               </button>
// //             </li>
// //           ))}
// //         </ul>
// //       </div>
// //       <button
// //         type="submit"
// //         style={{
// //           padding: '10px',
// //           width: '100%',
// //           backgroundColor: 'rgb(173, 136, 198)',
// //           color: 'white',
// //           border: 'none',
// //           borderRadius: '4px',
// //           cursor: 'pointer',
// //         }}
// //       >
// //         Créer le projet
// //       </button>
// //       </form>
// //       </div>
      
// //     );
// //   };
  
// //   export default CreateProject;


// import React, { useState } from 'react';
// import axios from '../../utils/HandleApi';


// const CreateProject = () => {
//     const [project, setProject] = useState({
//         title: '',
//         type: '',
//         description: '',
//         startDate: '',
//         endDate: '',
//     });

//     const [tasks, setTasks] = useState([]);
//     const [taskInput, setTaskInput] = useState('');

//     const handleProjectChange = (e) => {
//         setProject({ ...project, [e.target.name]: e.target.value });
//     };

//     const handleTaskChange = (e) => {
//         setTaskInput(e.target.value);
//     };

//     const addTask = (e) => {
//         e.preventDefault();
//         if (taskInput.trim()) {
//             setTasks([...tasks, { title: taskInput.trim() }]); // Ajout de la tâche à la liste
//             setTaskInput(''); // Réinitialisation du champ de tâche
//         }
//     };

//     const handleDeleteTask = (index) => {
//         setTasks(tasks.filter((_, i) => i !== index)); // Suppression d'une tâche
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const payload = { ...project, tasks }; // Préparer les données du formulaire
//         console.log('Payload:', payload);

//         try {
//             // Remplacez '/projects' par l'URL appropriée de votre API backend
//             const response = await axios.post('/projects', payload);
//             console.log('Projet créé avec succès :', response.data);
//             alert('Projet créé avec succès !');
            
//             // Réinitialiser les champs du formulaire après soumission
//             setProject({
//                 title: '',
//                 type: '',
//                 description: '',
//                 startDate: '',
//                 endDate: '',
//             });
//             setTasks([]);
//         } catch (error) {
//             console.error('Erreur lors de la création du projet:', error.response ? error.response.data : error.message);
//             alert('Erreur lors de la création du projet.');
//         }
//     };

//     return (
//         <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', width: '700px', position: 'relative', top: '50px', left: '400px' }}>
//             <h1>Create project</h1>
//             <form onSubmit={handleSubmit}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//                     <div>
//                         <h4>Project title</h4>
//                         <input
//                             type="text"
//                             name="title"
//                             placeholder="Titre du projet"
//                             value={project.title}
//                             onChange={handleProjectChange}
//                             required
//                             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
//                         />
//                     </div>
//                     <div>
//                         <h4>Project type</h4>
//                         <input
//                             type="text"
//                             name="type"
//                             placeholder="Type du projet (e.g., Web, Mobile, Data)"
//                             value={project.type}
//                             onChange={handleProjectChange}
//                             required
//                             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
//                         />
//                     </div>
//                 </div>
//                 <h4>Description</h4>
//                 <textarea
//                     name="description"
//                     placeholder="Description"
//                     value={project.description}
//                     onChange={handleProjectChange}
//                     required
//                     style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '700px', height: '100px' }}
//                 />
//                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//                     <div>
//                         <h4>Date debut</h4>
//                         <input
//                             type="date"
//                             name="startDate"
//                             value={project.startDate}
//                             onChange={handleProjectChange}
//                             required
//                             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
//                         />
//                     </div>
//                     <div>
//                         <h4>Date fin</h4>
//                         <input
//                             type="date"
//                             name="endDate"
//                             value={project.endDate}
//                             onChange={handleProjectChange}
//                             required
//                             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
//                         />
//                     </div>
//                 </div>

//                 {/* Section des tâches */}
//                 <div
//                     style={{
//                         background: 'white',
//                         padding: '20px',
//                         borderRadius: '8px',
//                         boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
//                         width: '600px',
//                         margin: '30px',
//                     }}
//                 >
//                     <h2>Ajouter des Tâches</h2>
//                     <div style={{ display: 'flex', marginBottom: '15px' }}>
//                         <input
//                             type="text"
//                             placeholder="Nom de la tâche"
//                             value={taskInput}
//                             onChange={handleTaskChange}
//                             style={{
//                                 flex: 1,
//                                 padding: '10px',
//                                 marginRight: '10px',
//                             }}
//                         />
//                         <button
//                             type="button"
//                             onClick={addTask}
//                             style={{
//                                 padding: '10px',
//                                 backgroundColor: 'rgb(173, 136, 198)',
//                                 color: 'white',
//                                 border: 'none',
//                                 borderRadius: '4px',
//                                 cursor: 'pointer',
//                             }}
//                         >
//                             Ajouter
//                         </button>
//                     </div>
//                     <h3>Liste des Tâches</h3>
//                     <ul>
//                         {tasks.map((task, index) => (
//                             <li
//                                 key={index}
//                                 style={{
//                                     display: 'flex',
//                                     justifyContent: 'space-between',
//                                     marginBottom: '10px',
//                                     padding: '10px',
//                                     background: '#f9f9f9',
//                                     borderRadius: '4px',
//                                 }}
//                             >
//                                 {task.title}
//                                 <button
//                                     onClick={() => handleDeleteTask(index)}
//                                     style={{
//                                         padding: '5px 10px',
//                                         backgroundColor: 'red',
//                                         color: 'white',
//                                         border: 'none',
//                                         borderRadius: '4px',
//                                         cursor: 'pointer',
//                                     }}
//                                 >
//                                     Supprimer
//                                 </button>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>

//                 <button
//                     type="submit"
//                     style={{
//                         padding: '10px',
//                         width: '100%',
//                         backgroundColor: 'rgb(173, 136, 198)',
//                         color: 'white',
//                         border: 'none',
//                         borderRadius: '4px',
//                         cursor: 'pointer',
//                     }}
//                 >
//                     Créer le projet
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default CreateProject;



// import '../styles/index.css'
// import React, { useState } from 'react';
// import axios from '../../utils/HandleApi';

// import CreateTask from './createtask';

// const CreateProject = ({ closeModal }) => {
//     const [project, setProject] = useState({
//         title: '',
//         type: '',
//         description: '',
//         endDate: '',
//     });
//     const [task, setTask] = useState({
//         title: '',
//         type: '',
//         description: '',
//         member: '',
//         project: '',
//         status: 'To Do',
//         dueDate: '',
//     });
    

//     const [tasks, setTasks] = useState([]);
//     const [taskInput, setTaskInput] = useState('');

//     const handleProjectChange = (e) => {
//         setProject({ ...project, [e.target.name]: e.target.value });
//     };

//     const handleTaskChange = (e) => {
//         setTaskInput(e.target.value);
//     };

//     const addTask = (e) => {
//         e.preventDefault();
//         if (taskInput.trim()) {
//             setTasks([...tasks, { title: taskInput.trim() }]);
//             setTaskInput('');
//         }
//     };

//     const handleDeleteTask = (index) => {
//         setTasks(tasks.filter((_, i) => i !== index));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const payload = { ...project };
//         try {
//             const response = await axios.post('/projects', payload);
//             alert('Projet créé avec succès !');
//             setProject({
//                 title: '',
//                 type: '',
//                 description: '',
//                 endDate: '',
//             });
//             closeModal(); // Fermer le modal après la création du projet
//         } catch (error) {
//             console.error('Erreur lors de la création du projet:', error.response ? error.response.data : error.message);
//             alert('Erreur lors de la création du projet.');
//         }
//     };

//     // const handleSubmit = async (e) => {
//     //     e.preventDefault();
//     //     const payload = { ...project };
    
//     //     try {
//     //         const response = await axios.post('/projects', payload);
//     //         alert('Projet créé avec succès !!');
//     //         addTask(payload); // Ajoute la tâche au parent
            
//     //     } catch (error) {
//     //         console.error('Erreur :', error.response?.data || error.message);
//     //         alert('Erreur lors de la création du projet.');
//     //     }
//     // };
    
//     const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false); 
//     // Ouvrir le modal
//   const openCreateProjectModal = () => {
//     setIsCreateProjectOpen(true);
//   };

//   // Fermer le modal
//   const closeCreateProjectModal = () => {
//     setIsCreateProjectOpen(false);
//   };
//     return (
//         <div className="create-project-form">
//             <h2>Créer un Projet</h2>
//             <form onSubmit={handleSubmit}>
//                 <div className="input-group">
//                     <div className="input-item">
//                         <label>Project Title</label>
//                         <input
//                             type="text"
//                             name="title"
//                             value={project.title}
//                             onChange={handleProjectChange}
//                             placeholder="Titre du projet"
//                             required
//                         />
//                     </div>
//                     <div className="input-item">
//                         <label>Project Type</label>
//                         <input
//                             type="text"
//                             name="type"
//                             value={project.type}
//                             onChange={handleProjectChange}
//                             placeholder="Type du projet (ex: Web, Mobile)"
//                             required
//                         />
//                     </div>
//                 </div>

//                 <div className="input-item">
//                     <label>Description</label>
//                     <textarea
//                         name="description"
//                         value={project.description}
//                         onChange={handleProjectChange}
//                         placeholder="Description du projet"
//                         required
//                     />
//                 </div>

//                 <div className="input-group"> 
//                     {/* <div className="input-item">
//                         <label>Date de début</label>
//                         <input
//                             type="date"
//                             name="startDate"
//                             value={project.startDate}
//                             onChange={handleProjectChange}
//                             required
//                         />
//                     </div> */}
//                     <div className="input-item">
//                         <label>Date de fin</label>
//                         <input
//                             type="date"
//                             name="endDate"
//                             value={project.endDate}
//                             onChange={handleProjectChange}
//                             required
//                         />
//                     </div>
//                 </div>

//                 {/* Section des Tâches */}
//                 <div className="tasks-section">
//                     <h3>Ajouter des tâches</h3>
//                     <div className="task-input">
                        
//                         <button type="button" onClick={openCreateProjectModal}>Ajouter</button>
//                     </div>

//                     {isCreateProjectOpen && (
//         <div className="modal" onClick={closeCreateProjectModal}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//           <CreateTask closeModal={closeCreateProjectModal}/>

//             <button className="close-btn" onClick={closeCreateProjectModal}>
//               Fermer
//             </button>
//           </div>
//         </div>)}

//                     <ul className="task-list">
//                         {tasks.map((task, index) => (
//                             <li key={index}>
//                                 {task.title}
//                                 <button type="button" onClick={() => handleDeleteTask(index)}>
//                                     Supprimer
//                                 </button>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>

//                 <button type="submit">Créer le projet</button>
//             </form>
//         </div>
//     );
// };

// export default CreateProject;



import './styles/index.css'
import React, { useState } from 'react';
import axios from '../utils/HandleApi';
import CreateTask from './createtask';

const CreateProject = ({ closeModal }) => {
    const [project, setProject] = useState({
        title: '',
        type: '',
        description: '',
        dueDate: '',
        members :[], 
    });
    const [tasks, setTasks] = useState([]);
    const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);

    const handleProjectChange = (e) => {
        const { name, value } = e.target;
    setProject((prevState) => ({
        ...prevState,
        [name]: value,
    }));
    };

    const addTask = (task) => {
        setTasks((tasks) => [...tasks, task]);
    };

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     const payload = { ...project, tasks };  // Include tasks in the project payload
    //     try {
    //         const response = await axios.post('/projects', payload);
    //         alert('Projet créé avec succès !');
    //         setProject({
    //             title: '',
    //             type: '',
    //             description: '',
    //             endDate: '',
    //         });
    //         setTasks([]);
    //         closeModal();  // Close the modal after project creation
    //     } catch (error) {
    //         console.error('Erreur lors de la création du projet:', error.response ? error.response.data : error.message);
    //         alert('Erreur lors de la création du projet.');
    //     }
    // };
    // const handleSubmit = async (e) => {
    //     e.preventDefault();  // Empêche le comportement par défaut du formulaire
    
    // //     // Assure-toi que le projet a tous les champs nécessaires
    // //     if (!project.title || !project.type || !project.description || !project.dueDate) {
    // //         alert('Tous les champs du projet doivent être remplis.');
    // //         return;
    // //     }
    
    // //     // Assurer que les tâches ont toutes les informations nécessaires (exemple : member, dueDate)
    // //     const updatedTasks = tasks.map(task => {
    // //         if (!task.member || !task.dueDate) {
    // //             alert('Chaque tâche doit avoir un membre et une date d\'échéance.');
    // //             throw new Error('Tâche incomplète');
    // //         }
    // //         return { ...task, member: Array.isArray(task.member) ? task.member : (task.member ? [task.member] : []) };

    // //     });
        
    // //     // Extraire les membres des tâches
    // //     const membersFromTasks = tasks.map(task => task.member).flat().map(member => member.id || member);  // Extraire uniquement les IDs
    // //     const uniqueMembers = [...new Set(membersFromTasks.filter(id => id))];  // Supprimer les doublons et les identifiants vides
        
    // //     // Créer un payload avec les membres extraits des tâches et les autres données du projet
    // //     const payload = {
    // //         project: { ...project, members: uniqueMembers },  // Ajouter les membres au projet
    // //         tasks: updatedTasks,  // Tâches mises à jour avec les membres et les dates
    // //     };
        
    // //     console.log('Données du projet:', payload.project);
    // //     console.log('Données du task:', payload.tasks);
        
        


    // //     try {
    // //         // Envoi d'une requête POST pour créer un projet à l'API /projects
    // //         const projectResponse = await axios.post('/projects', payload.project);
    // //         console.log('Projet créé avec succès:', projectResponse.data);
    
    // //         // Envoi d'une requête POST pour créer des tâches à l'API /tasks
    // //         const tasksResponse = await axios.post('/tasks', updatedTasks);
    // //         console.log('Tâches créées avec succès:', tasksResponse.data);
    
    // //         // Affichage d'un message de succès
    // //         alert('Projet et tâches créés avec succès !');
    
    // //         // Réinitialiser les états du projet et des tâches
    // //         setProject({
    // //             title: '',
    // //             type: '',
    // //             description: '',
    // //             endDate: '',
    // //         });
    // //         setTasks([]);  // Réinitialiser la liste des tâches
    
    // //         // Fermer la fenêtre modale après la création
    // //         closeModal();
    
    // //     } catch (error) {
    // //         // Si l'erreur a une réponse détaillée, l'afficher
    // //         if (error.response) {
    // //             console.error('Erreur lors de la création du projet ou des tâches:', error.response.data);
    // //             alert(`Erreur: ${error.response.data.message || 'Une erreur est survenue.'}`);
    // //         } else {
    // //             // Si l'erreur ne possède pas de réponse (erreur réseau ou autre), l'afficher
    // //             console.error('Erreur lors de la création du projet ou des tâches:', error.message);
    // //             alert(`Erreur: ${error.message || 'Une erreur est survenue.'}`);
    // //         }
    // //     }
    // // Vérification des champs obligatoires du projet
    // if (!project.title || !project.type || !project.description || !project.dueDate) {
    //     alert('Tous les champs du projet doivent être remplis.');
    //     return;
    // }

    // try {
    //     // Extraction des membres uniques à partir des tâches
    //     const id_members = [...new Set(tasks.flatMap(task => task.member))];
    //     if (id_members.length === 0) {
    //         alert("Aucun membre assigné aux tâches !");
    //         return;
    //     }

    //     // Prépare le payload pour le projet
    //     const projectPayload = {
    //         ...project,
    //         members:id_members,
    //     };

    //     console.log('Payload du projet:', projectPayload);

    //     // Création du projet
    //     const projectResponse = await axios.post('/projects', projectPayload);
    //     const projectId = projectResponse.data._id; // Récupère l'ID du projet
    //     console.log('Projet créé avec succès:', projectResponse.data);

    //     // Mise à jour des tâches avec l'ID du projet
    //     const updatedTasks = tasks.map(task => ({
    //         ...task,
    //         project: projectId, // Associe l'ID du projet à chaque tâche
    //     }));

    //     console.log('Tâches mises à jour avec l\'ID du projet:', updatedTasks);

    //     // Création des tâches associées
    //     const tasksResponse = await axios.post('/tasks', updatedTasks);
    //     console.log('Tâches créées avec succès:', tasksResponse.data);

    //     alert('Projet et tâches créés avec succès !');

    //     // Réinitialisation
    //     setProject({
    //         title: '',
    //         type: '',
    //         description: '',
    //         dueDate: '',
            
    //     });
    //     setTasks([]);
    //     closeModal();
    // } catch (error) {
    //     console.error('Erreur lors de la création du projet ou des tâches:', error.response?.data || error.message);
    //     alert(`Erreur: ${error.response?.data?.message || error.message}`);
    // }
    // };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
    
        if (!project.title || !project.type || !project.description || !project.dueDate) {
            alert("Tous les champs du projet doivent être remplis.");
            return;
        }
    
        // Récupérer les IDs des membres à partir des tâches
        const memberIds = tasks.map(task => task.member).flat();  // Assurez-vous que `task.member` contient les IDs
    
        // Vérifier si des membres ont été extraits
        console.log("Membres extraits:", memberIds);
    
        // Si il n'y a pas de membres extraits, alerte
        if (memberIds.length === 0) {
            alert("Le projet doit avoir au moins un membre.");
            return;
        }
        
        // Ajouter les membres directement dans l'objet project
        
    
        // Créez le payload avec les membres
        const projectPayload = {
            ...project,
            members: [...new Set(memberIds)], // Supprime les doublons
        };
        console.log("Payload du projet:", projectPayload);
        setProject({
            ...project,
            members: [...new Set(memberIds)], // Mettre à jour `members` ici
        });
        console.log("Données du projet avant création:", project);  // Vérifiez que project contient les bonnes données

        
    
        try {
            // Envoi de la requête pour créer le projet
            const projectResponse = await axios.post('/projects', projectPayload);
            console.log('Projet créé avec succès:', projectResponse.data.user);
    
            // Ajouter les tâches avec l'ID du projet
            if (!projectResponse.data.user._id) {
                console.error("Erreur: L'ID du projet est introuvable.");
                return;
            }
            
            const tasksWithProjectId = tasks.map(task => ({
                title: task.title,
                description: task.description,
                member: task.member, // Vérifiez que `task.member` est un ObjectId valide
                project: projectResponse.data.user._id, // Assurez-vous que cet ID existe
                dueDate: task.dueDate,
                type: task.type,
            }));
            
            console.log("Payload des tâches avec ID de projet:", tasksWithProjectId);
            
            
            // const tasksWithProjectId = tasks.map(task => ({
            //     title: task.title,
            //     description: task.description,
            //     member: task.member,  // Assurez-vous que `task.member` est un ObjectId valide
            //     project: projectResponse.data._id,  // L'ID du projet créé
            //     dueDate: task.dueDate,
            //     type:task.type,
            // }));
            // console.log("Payload du task:", tasksWithProjectId);
            // Envoi des tâches
            // const taskPayload = {
            //     ...tasksWithProjectId,
              
            // };
            // // console.log('taskPayload:', taskPayload);
            const tasksResponse = await axios.post('/tasks', tasksWithProjectId);
            console.log('Tâches créées avec succès:', tasksResponse.data);
    
            alert('Projet et tâches créés avec succès !');
    
            // Réinitialisation après création
            setProject({
                title: '',
                type: '',
                description: '',
                dueDate: '',
                members: [],
            });
            setTasks([]);
            closeModal();
    
        } catch (error) {
            console.error("Erreur lors de la création du projet ou des tâches:", error.response?.data || error.message);
            alert("Erreur lors de la création du projet.");
        }
    };
      
    const openCreateTaskModal = () => {
        setIsCreateTaskOpen(true);
    };

    const closeCreateTaskModal = () => {
        setIsCreateTaskOpen(false);
    };
    const handleDeleteTask = (index) => {
                setTasks(tasks.filter((_, i) => i !== index));
            };

    return (
        <div className="create-project-form">
            <h2>Create a Project</h2>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <div className="input-item">
                        <label>Project Title</label>
                        <input
                            type="text"
                            name="title"
                            value={project.title}
                            onChange={handleProjectChange}
                            placeholder="Projet title"
                            required
                        />
                    </div>
                    <div className="input-item">
                        <label>Project Type</label>
                        <input
                            type="text"
                            name="type"
                            value={project.type}
                            onChange={handleProjectChange}
                            placeholder="Project type"
                            required
                        />
                    </div>
                </div>

                <div className="input-item">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={project.description}
                        onChange={handleProjectChange}
                        placeholder="Projet description"
                        required
                    />
                </div>

                <div className="input-item">
                    <label>Due date</label>
                    <input
                        type="date"
                        name="dueDate"
                        value={project.dueDate}
                        onChange={handleProjectChange}
                        required
                    />
                </div>

                <div className="mytasks-section">
                    <div className='mytasksection'>
                    <h3>Addtasks</h3>
                    <button type="button" onClick={openCreateTaskModal}>Add task</button></div>

                    {isCreateTaskOpen && (
                        <div className="mymodal" onClick={closeCreateTaskModal}>
                            <div className="mymodal-content" onClick={(e) => e.stopPropagation()}>
                                <CreateTask addTask={addTask} closeModal={closeCreateTaskModal} project={project}/>
                                <button className="close-btn" onClick={closeCreateTaskModal}>Fermer</button>
                            </div>
                        </div>
                    )}

                    <ul className="task-list">
                        {tasks.map((task, index) => (
                            <li key={index}>
                               {task.title}
                                <button type="button" onClick={() => handleDeleteTask(index)}>
                                                                 Delete
                                                             </button>
                            </li>
                            
                        ))}
                    </ul>
                </div>

                <button type="submit">Créer le projet</button>
            </form>
        </div>
    );
};

export default CreateProject;
