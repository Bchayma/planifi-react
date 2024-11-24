// import React, { useState } from 'react';
// import { TextField, Button, Box } from '@mui/material'; // Utilisation des composants MUI

// // const CreateProjectForm = () => {
// //   // State pour les champs du formulaire
// //   const [projectName, setProjectName] = useState('');
// //   const [projectDescription, setProjectDescription] = useState('');
// //   const [startDate, setStartDate] = useState('');
// //   const [endDate, setEndDate] = useState('');

// //   // Fonction pour gérer la soumission du formulaire
// //   const handleSubmit = (event) => {
// //     event.preventDefault();
// //     // Ici, vous pouvez envoyer les données à un serveur ou les traiter localement
// //     console.log('Nom du projet:', projectName);
// //     console.log('Description:', projectDescription);
// //     console.log('Date de début:', startDate);
// //     console.log('Date de fin:', endDate);

// //     // Réinitialisation du formulaire
// //     setProjectName('');
// //     setProjectDescription('');
// //     setStartDate('');
// //     setEndDate('');
// //   };

// //   return (
// //     <Box
// //       component="form"
// //       onSubmit={handleSubmit}
// //       display="flex"
// //       flexDirection="column"
// //       alignItems="center"
// //       padding="20px"
// //       width="100%"
// //       maxWidth="500px"
// //       margin="0 auto"
// //     >
// //       <h2>Créer un Nouveau Projet</h2>

// //       {/* Nom du projet */}
// //       <TextField
// //         label="Nom du projet"
// //         variant="outlined"
// //         value={projectName}
// //         onChange={(e) => setProjectName(e.target.value)}
// //         required
// //         fullWidth
// //         margin="normal"
// //       />

// //       {/* Description du projet */}
// //       <TextField
// //         label="Description"
// //         variant="outlined"
// //         value={projectDescription}
// //         onChange={(e) => setProjectDescription(e.target.value)}
// //         multiline
// //         rows={4}
// //         required
// //         fullWidth
// //         margin="normal"
// //       />

// //       {/* Date de début */}
// //       <TextField
// //         label="Date de début"
// //         type="date"
// //         variant="outlined"
// //         value={startDate}
// //         onChange={(e) => setStartDate(e.target.value)}
// //         required
// //         fullWidth
// //         margin="normal"
// //         InputLabelProps={{
// //           shrink: true,
// //         }}
// //       />

// //       {/* Date de fin */}
// //       <TextField
// //         label="Date de fin"
// //         type="date"
// //         variant="outlined"
// //         value={endDate}
// //         onChange={(e) => setEndDate(e.target.value)}
// //         required
// //         fullWidth
// //         margin="normal"
// //         InputLabelProps={{
// //           shrink: true,
// //         }}
// //       />

// //       {/* Bouton de soumission */}
// //       <Button
// //         type="submit"
// //         variant="contained"
// //         color="primary"
// //         fullWidth
// //         style={{ marginTop: '20px' }}
// //       >
// //         Créer le projet
// //       </Button>
// //     </Box>
// //   );
// // };

// // export default CreateProjectForm;
// import axios from '../../utils/HandleApi'
// const CreateProject = () => {
//     // État pour les informations du projet
//     const [project, setProject] = useState({
//       title: '',
//       type: '',
//       description: '',
//       startDate: '',
//       endDate: '',
//     });
  
//     // État pour les tâches du projet
    
//     const [task, setTask] = useState([]);
//     const [taskInput, setTaskInput] = useState('');
  
//     // Gestion des modifications dans les champs du formulaire projet
//     const handleProjectChange = (e) => {
//       setProject({ ...project, [e.target.name]: e.target.value });
//     };
  
//     // Gestion des modifications dans les champs des tâches
//     const handleTaskChange = (e) => {
//       setTaskInput(e.target.value);
//     };
  
//     // Ajouter une tâche à la liste
//     const addTask = (e) => {
//       e.preventDefault();
//       if (task.title && task.description && task.deadline) {
//         setTask([...task, task]);
//         setTask({ title: '' }); // Réinitialiser le formulaire des tâches
//       }
//     };
  
//     // Supprimer une tâche
//     const removeTask = (index) => {
//       const updatedTasks = tasks.filter((_, i) => i !== index);
//       setTask(updatedTasks);
//     };
  
//     // Soumettre le projet avec les tâches
//     // const handleSubmit = async (e) => {
//     //   e.preventDefault();
//     //   const payload = { ...project, tasks };
//     //   console.log('Payload:', payload);
//     //   // Envoyer les données au backend ici avec fetch ou Axios
//     // };

//     const handleSubmit = async (e) => {
//       e.preventDefault();
//       const payload = { ...project, task }; // Préparer les données du formulaire
      
//       try {
//           // const response = await axios.post('/projects', payload); // POST vers votre backend
//           const response = await axios.post('/projects', payload, );
//           console.log('Projet créé avec succès :', response.data);
//           alert('Projet créé avec succès !');
//           // Réinitialiser le formulaire
//           setProject({
//               title: '',
//               type: '',
//               name: '',
//               description: '',
//               startDate: '',
//               endDate: '',
//           });
//           setTask([]);
//       } catch (error) {

//         console.error("Erreur lors de la création du projet:", error.response ? error.response.data : error.message);
//           alert('Erreur lors de la création du projet.');
//       }
//   };


    

//     const handleAddTask = () => {
//         if (taskInput.trim()) {
//           setTask([...task, { title: taskInput.trim()}]);
//           setTaskInput(""); // Réinitialise le champ après l'ajout
//         }
//       };
//       const handleDeleteTask = (index) => {
//         setTask(task.filter((_, i) => i !== index));
//       };
    
    
  
//     return (
//       <div style={{ padding: '20px',display: 'flex',
//         width:'700px',position:'relative',top:'50px', left:'400px' , flexDirection: 'column',  }}>
//         <h1>Créer un Projet</h1>
//         {/* Formulaire pour les informations du projet */}
//         <form onSubmit={handleSubmit}>
//             <div style={{display:'flex',justifyContent: 'space-between'}}>
//             <div>
//           <h4>Project title</h4>
//           <input
//             type="text"
//             name="title"
//             placeholder="Titre du projet"
//             value={project.title}
//             onChange={handleProjectChange}
//             required
//             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
//           /></div>
//           <div>
//           <h4>Project type</h4>
//           <input
//             type="text"
//             name="type"
//             placeholder="Type du projet (e.g., Web, Mobile, Data)"
//             value={project.type}
//             onChange={handleProjectChange}
//             required
//             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
//           /></div>
//           </div>
//           <h4>Description</h4>
//           <textarea
//             name="description"
//             placeholder="Description"
//             value={project.description}
//             onChange={handleProjectChange}
//             required
//             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '700px', height: '100px' }}
//           /><div style={{display:'flex',justifyContent: 'space-between'}}><div >
//           <h4>Date debut</h4>
//           <input
//             type="date"
//             name="startDate"
//             value={project.startDate}
//             onChange={handleProjectChange}
//             required
//             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
//           /></div>
//           <div>
//           <h4>date fin</h4>
//           <input
//             type="date"
//             name="endDate"
//             value={project.endDate}
//             onChange={handleProjectChange}
//             required
//             style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
//           /></div></div>
          
  
          
  
//           {/* Section des tâches */}
//       <div
//         style={{
//           background: "white",
//           padding: "20px",
//           borderRadius: "8px",
//           boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
//           width: "600px",
//           margin:"30px",
//         }}
//       >
//         <h2>Ajouter des Tâches</h2>
//         <div style={{ display: "flex", marginBottom: "15px", }}>
//           <input
//             type="text"
//             placeholder="Nom de la tâche"
//             value={taskInput}
//             // onChange={(e) => setTaskInput(e.target.value)}
//             onChange={handleTaskChange}
//             style={{
//               flex: 1,
//               padding: "10px",
//               marginRight: "10px",
//             }}
//           />
//           <button
//             type="button"
//             onClick={handleAddTask}
//             style={{
//               padding: "10px",
//               backgroundColor: "rgb(173, 136, 198)",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               cursor: "pointer",
//             }}
//           >
//             Ajouter
//           </button>
//         </div>
//         <h3>Liste des Tâches</h3>
//         <ul>
//           {task.map((task, index) => (
//             <li
//               key={index}
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 marginBottom: "10px",
//                 padding: "10px",
//                 background: "#f9f9f9",
//                 borderRadius: "4px",
                
//               }}
//             >
//               {task}
//               <button
//                 onClick={() => handleDeleteTask(index)}
//                 style={{
//                   padding: "5px 10px",
//                   backgroundColor: "red",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "4px",
//                   cursor: "pointer",
//                 }}
//               >
//                 Supprimer
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>
//       <button
//         type="submit"
//         style={{
//           padding: '10px',
//           width: '100%',
//           backgroundColor: 'rgb(173, 136, 198)',
//           color: 'white',
//           border: 'none',
//           borderRadius: '4px',
//           cursor: 'pointer',
//         }}
//       >
//         Créer le projet
//       </button>
//       </form>
//       </div>
      
//     );
//   };
  
//   export default CreateProject;


import React, { useState } from 'react';
import axios from '../../utils/HandleApi';

const CreateProject = () => {
    const [project, setProject] = useState({
        title: '',
        type: '',
        description: '',
        startDate: '',
        endDate: '',
    });

    const [tasks, setTasks] = useState([]);
    const [taskInput, setTaskInput] = useState('');

    const handleProjectChange = (e) => {
        setProject({ ...project, [e.target.name]: e.target.value });
    };

    const handleTaskChange = (e) => {
        setTaskInput(e.target.value);
    };

    const addTask = (e) => {
        e.preventDefault();
        if (taskInput.trim()) {
            setTasks([...tasks, { title: taskInput.trim() }]); // Ajout de la tâche à la liste
            setTaskInput(''); // Réinitialisation du champ de tâche
        }
    };

    const handleDeleteTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index)); // Suppression d'une tâche
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...project, tasks }; // Préparer les données du formulaire
        console.log('Payload:', payload);

        try {
            // Remplacez '/projects' par l'URL appropriée de votre API backend
            const response = await axios.post('/projects', payload);
            console.log('Projet créé avec succès :', response.data);
            alert('Projet créé avec succès !');
            
            // Réinitialiser les champs du formulaire après soumission
            setProject({
                title: '',
                type: '',
                description: '',
                startDate: '',
                endDate: '',
            });
            setTasks([]);
        } catch (error) {
            console.error('Erreur lors de la création du projet:', error.response ? error.response.data : error.message);
            alert('Erreur lors de la création du projet.');
        }
    };

    return (
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', width: '700px', position: 'relative', top: '50px', left: '400px' }}>
            <h1>Créer un Projet</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                        <h4>Project title</h4>
                        <input
                            type="text"
                            name="title"
                            placeholder="Titre du projet"
                            value={project.title}
                            onChange={handleProjectChange}
                            required
                            style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
                        />
                    </div>
                    <div>
                        <h4>Project type</h4>
                        <input
                            type="text"
                            name="type"
                            placeholder="Type du projet (e.g., Web, Mobile, Data)"
                            value={project.type}
                            onChange={handleProjectChange}
                            required
                            style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
                        />
                    </div>
                </div>
                <h4>Description</h4>
                <textarea
                    name="description"
                    placeholder="Description"
                    value={project.description}
                    onChange={handleProjectChange}
                    required
                    style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '700px', height: '100px' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                        <h4>Date debut</h4>
                        <input
                            type="date"
                            name="startDate"
                            value={project.startDate}
                            onChange={handleProjectChange}
                            required
                            style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
                        />
                    </div>
                    <div>
                        <h4>Date fin</h4>
                        <input
                            type="date"
                            name="endDate"
                            value={project.endDate}
                            onChange={handleProjectChange}
                            required
                            style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '300px' }}
                        />
                    </div>
                </div>

                {/* Section des tâches */}
                <div
                    style={{
                        background: 'white',
                        padding: '20px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
                        width: '600px',
                        margin: '30px',
                    }}
                >
                    <h2>Ajouter des Tâches</h2>
                    <div style={{ display: 'flex', marginBottom: '15px' }}>
                        <input
                            type="text"
                            placeholder="Nom de la tâche"
                            value={taskInput}
                            onChange={handleTaskChange}
                            style={{
                                flex: 1,
                                padding: '10px',
                                marginRight: '10px',
                            }}
                        />
                        <button
                            type="button"
                            onClick={addTask}
                            style={{
                                padding: '10px',
                                backgroundColor: 'rgb(173, 136, 198)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                            }}
                        >
                            Ajouter
                        </button>
                    </div>
                    <h3>Liste des Tâches</h3>
                    <ul>
                        {tasks.map((task, index) => (
                            <li
                                key={index}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '10px',
                                    padding: '10px',
                                    background: '#f9f9f9',
                                    borderRadius: '4px',
                                }}
                            >
                                {task.title}
                                <button
                                    onClick={() => handleDeleteTask(index)}
                                    style={{
                                        padding: '5px 10px',
                                        backgroundColor: 'red',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                    }}
                                >
                                    Supprimer
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <button
                    type="submit"
                    style={{
                        padding: '10px',
                        width: '100%',
                        backgroundColor: 'rgb(173, 136, 198)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                    }}
                >
                    Créer le projet
                </button>
            </form>
        </div>
    );
};

export default CreateProject;
