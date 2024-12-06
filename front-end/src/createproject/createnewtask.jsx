import React, { useState, useEffect } from 'react';
import './styles/task.css';
import axios from '../utils/HandleApi';

const CreateNewTask = (closeModal ) => {
    const [error, setError] = useState(null);
    const [task, setTask] = useState({
        title: '',
        type: '',
        description: '',
        member: '',
        project: '', 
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
      const [projects, setProjects] = useState([]); 
      const fetchProjects = async () => {
        try {
            const response = await axios.get('/projects');
            console.log('Projets récupérés:', response.data);
            setProjects(response.data);
        } catch (error) {
            console.error('Erreur lors de la récupération des projets:', error);
            setError(error.response?.data?.message || 'Erreur lors de la récupération des projets');
        }
    };
    
       // Appelle fetchUsers lorsque le composant est monté
       useEffect(() => {
        fetchUsers();
        fetchProjects(); // Ajout de l'appel à fetchProjects
    }, []);


    const handleChange = (e) => {
        setTask({ ...task, [e.target.name]: e.target.value });
    };

    
    const handleSubmit = () => {
        // Prépare les données à transmettre au parent
        const payload = { ...task };
        // addTask(payload); // Appelle la fonction du parent pour transmettre la tâche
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
                    <label>Project</label>
                    <select name="project" value={task.project} onChange={handleChange} required>
                    <option value="">Choose a project</option>
            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.title} 
              </option>
            ))}
                    </select>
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
                    <label>Due date</label>
                    <input
                        type="date"
                        name="dueDate"
                        value={task.dueDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="button" className="submit-btn" onClick={handleSubmit}>
                    Create task
                </button>
            </div>
        </div>
    );
};

export default CreateNewTask;
