import React, { useState , useEffect } from "react";
import TaskCard from "../components/TaskCard";
import AppBar from "../components/AppBar";
import Sidebar from "../components/Sidebar";
import TaskDetailsPopup from "../components/TaskDetailsPopup"; // New popup component
import "./UserDashboard.css";
import axios from '../utils/HandleApi';
import CreateNewTask from "../createproject/createnewtask";

const UserDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  // const [tasks, setTasks] = useState([
  //   { id: 1, title: "Task 1", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.", project: "Project A", status: "to do", dueDate: "2024-11-30" },
  //   { id: 2, title: "Task 2", description: "Fix bugs", project: "Project B", status: "completed", dueDate: "2024-12-05" },
  //   { id: 3, title: "Task 3", description: "Design homepage", project: "Project C", status: "to do", dueDate: "2024-12-10" },
  //   { id: 4, title: "Task 4", description: "Update API documentation", project: "Project D", status: "to do", dueDate: "2024-11-28" },
  //   { id: 5, title: "Task 5", description: "Testing the app", project: "Project E", status: "to do", dueDate: "2024-11-29" },
  // ]);
  const [isCreateProjectOpen1, setIsCreateProjectOpen1] = useState(false); // État pour contrôler l'ouverture du popup

  const openCreateProjectModal1 = () => {
    setIsCreateProjectOpen1(true); // Ouvrir le modal
  };

  const closeCreateProjectModal1 = () => {
    setIsCreateProjectOpen1(false); // Fermer le modal
  };

  const fetchTasks = async () => {
    try {
      const response = await axios.get('/tasks');
      console.log('Tâches récupérées:', response.data);
  
      if (response.data.success && Array.isArray(response.data.data)) {
        setTasks(response.data.data); // Passez seulement le tableau des tâches
      } else {
        setError('Aucune tâche disponible ou erreur dans la réponse');
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des tâches:', error);
      setError(error.response?.data?.message || 'Erreur lors de la récupération des tâches');
    }
  };
  

 useEffect(() => {
      fetchTasks(); // Ajout de l'appel à fetchProjects
  }, []);


  // const updateTaskStatus = (id, newStatus) => {
  //   setTasks(tasks.map((task) => (task.id === id ? { ...task, status: newStatus } : task)));
  //   closePopup();
  // };
  // const updateTaskStatus = async (id, newStatus) => {
  //   try {
  //     const response = await axios.put(`/tasks/${id}`, { status: newStatus });
  //     console.log('Tâche mise à jour:', response.data);
  //     setTasks(tasks.map((task) => (task._id === id ? { ...task, status: newStatus } : task)));
  //     closePopup();
  //   } catch (error) {
  //     console.error('Erreur lors de la mise à jour de la tâche:', error);
  //     setError(error.response?.data?.message || 'Erreur lors de la mise à jour de la tâche');
  //   }
  // };
  // const updateTaskStatus = (id, newStatus) => {
  //   console.log("Updating task:", id, "to status:", newStatus);
  //   setTasks((prevTasks) =>
  //     prevTasks.map((task) => {
  //       console.log("Checking task:", task._id, "against id:", id); // Vérifiez avec _id
  //       return task._id === id ? { ...task, status: newStatus } : task; // Comparez avec _id
  //     })
  //   );
  //   closePopup();
  // };
  const updateTaskStatus = async (id, newStatus) => {
    try {
      // 1. Mettre à jour le statut dans l'état local de l'application
      console.log("Updating task:", id, "to status:", newStatus);
      setTasks((prevTasks) =>
        prevTasks.map((task) => {
          console.log("Checking task:", task._id, "against id:", id);
          return task._id === id ? { ...task, status: newStatus } : task;
        })
      );
  
      // 2. Envoyer la requête PUT au backend pour mettre à jour la tâche dans la base de données
      const response = await axios.put(`/tasks/${id}`, { status: newStatus });
  
      if (response.status === 200) {
        console.log("Tâche mise à jour avec succès dans la base de données");
      } else {
        console.error("Erreur lors de la mise à jour de la tâche dans la base de données", response.data);
      }
  
      // 3. Fermer le popup
      closePopup();
    } catch (error) {
      console.error("Erreur lors de la mise à jour de la tâche:", error);
      setError(error.response?.data?.message || 'Erreur lors de la mise à jour de la tâche');
    }
  };
  
  

  // const updateTaskStatus = (id, newStatus) => {
  //   setTasks((prevTasks) =>
  //     prevTasks.map((task) => {
  //       // Compare using toString to ensure proper equality
  //       if (task._id ==id) {
  //         return { ...task, status: newStatus };
  //       }
  //       return task;
  //     })
  //   );
  //   closePopup();
  // };
  const openPopup = (task) => {
    console.log("Opening popup for task:", task._id);  // Vérifiez que vous avez bien l'ID
    setSelectedTask(task);
  };
  
  const closePopup = () => {
    setSelectedTask(null);
  };

  return (
    <div className="app-container">
      <AppBar />
      <div className="app-content">
        <Sidebar />
        <div className="but">
        <button onClick={openCreateProjectModal1}>Créer une tache</button>

{/* Afficher CreateProject en modal si isCreateProjectOpen est vrai */}
{isCreateProjectOpen1 && (
  <div className="mymodal" onClick={closeCreateProjectModal1}>
    <div className="mymodal-content" onClick={(e) => e.stopPropagation()}>
    <CreateNewTask closeModal={closeCreateProjectModal1} />
      <button className="b1" onClick={closeCreateProjectModal1}>Fermer</button>
    </div>
  </div>
)}</div>
        <div className="task-list1">
          {tasks.map((task) => (
            <TaskCard
            key={task.id}
            id={task._id} 
            title={task.title}
            description={task.description}
            status={task.status}
            member={task.member}
            project={task.project?.title || "No Project"}
            dueDate={task.dueDate} // Pass the member information
              onClick={() => openPopup(task)} // Open popup on click
            />
          ))}
        </div>
      </div>
      {selectedTask && (
        <>
          <div className="popup-overlay" onClick={closePopup}></div>
          <TaskDetailsPopup
              task={selectedTask }
              
              onClose={closePopup}
              onMarkAsDone={() => updateTaskStatus(selectedTask._id, "Completed")}
              onMarkAsInProgress={() => updateTaskStatus(selectedTask._id, "To Do")} // Pass the handler
/>
        </>
      )}
    </div>
  );
};

export default UserDashboard;
