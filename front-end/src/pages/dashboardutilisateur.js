// import React, { useState, useEffect } from "react";
// import './dashboard.css';
// import ProjectCard from "../components/ProjectCard/ProjectCard";
// import Slidebar from '../components/Slidebar';
// import axios from "axios";



// const Dashboard = () => {
//   const [Project, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);
  

//   useEffect(() => {
//     const storedProjects = localStorage.getItem('Project');
    
//     if (storedProjects) {
//       setProjects(JSON.parse(storedProjects));
//       setLoading(false);  // Stop loading if data is available in localStorage
//     } else {
//       // If no data in localStorage, fetch from the API
//       axios
//         .get("http://localhost:8000/api/Project")
//         .then((response) => {
//           setProjects(response.data);
//           localStorage.setItem('Project', JSON.stringify(response.data)); // Save to localStorage
//           setLoading(false);
//         })
//         .catch((error) => {
//           console.error("Error fetching projects:", error);
//           setLoading(false);
//         });
//     }
//   }, []);
  
//   const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
//   const [isNotificationsMenuOpen, setIsNotificationsMenuOpen] = useState(false);
//   const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
//   const [isPagesMenuOpen, setIsPagesMenuOpen] = useState(false);

//   // Define toggle function
//   const togglePagesMenu = () => {
//     setIsPagesMenuOpen(prevState => !prevState);
//   }

//   const toggleSideMenu = () => setIsSideMenuOpen(!isSideMenuOpen);
//   const toggleNotificationsMenu = () => setIsNotificationsMenuOpen(!isNotificationsMenuOpen);
//   const toggleProfileMenu = () => setIsProfileMenuOpen(!isProfileMenuOpen);
//   const [showPopup, setShowPopup] = useState(false);  // Track popup visibility
//   const [newProject, setNewProject] = useState({
//     title: "",
//     description: "",
//     members: "",
//     progress: 0,
//   });

//   const handleAddProject = (e) => {
//     e.preventDefault();
  
//     axios.post("http://localhost:8000/api/Project", {
//         ...newProject,
//         members: typeof newProject.members === "string"
//           ? newProject.members.split(",").map((m) => m.trim())
//           : newProject.members, // Safeguard array
//       })
//       .then(() => {
//         // After adding, re-fetch the projects
//         axios.get("http://localhost:8000/api/Project")
//           .then((response) => {
//             setProjects(response.data);
//             localStorage.setItem('Project', JSON.stringify(response.data)); // Update localStorage
//           })
//           .catch((error) => {
//             console.error("Error fetching projects:", error);
//             alert("Failed to load projects. Please try again later.");
//           });
//       });
//   };
  

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setNewProject((prev) => ({
//       ...prev,
//       [name]: name === "members"
//         ? value.split(",").map(member => member.trim())
//         : value,
//     }));
//   };

//   return (
//     <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
//       {/* Sidebar */}
//       <Slidebar
//         togglePagesMenu={togglePagesMenu}
//         isPagesMenuOpen={isPagesMenuOpen}
//         setShowPopup={setShowPopup}
//       />
//       {/* Overlay for mobile menu */}
//       {isSideMenuOpen && (
//         <div className="fixed inset-0 z-10 flex items-end bg-black bg-opacity-50 sm:items-center sm:justify-center"></div>
//       )}

//       {/* Main content */}
//       <div className="dashboard-content">
//       <header className="z-10 py-4 bg-white shadow-md dark:bg-gray-800 w-full fixed top-0 left-0">
//   <div className="flex items-center justify-between h-full px-6 mx-auto text-purple-600 dark:text-purple-300 max-w-full">
//     <button
//       className="p-1 mr-5 -ml-1 rounded-md md:hidden focus:outline-none focus:shadow-outline-purple"
//       onClick={toggleSideMenu}
//       aria-label="Menu"
//     >
//       <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
//         <path
//           fillRule="evenodd"
//           d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
//           clipRule="evenodd"
//         ></path>
//       </svg>
//     </button>

//     {/* Search bar */}
//     <div className="flex justify-center flex-1 lg:mr-32">
//       <div className="relative w-full max-w-xl mr-6 focus-within:text-purple-500">
//         <div className="absolute inset-y-0 flex items-center pl-2">
//           <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
//             <path
//               fillRule="evenodd"
//               d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
//               clipRule="evenodd"
//             ></path>
//           </svg>
//         </div>
//         <input
//           className="w-full pl-8 pr-2 text-sm text-gray-700 placeholder-gray-600 bg-gray-100 border-0 rounded-md dark:placeholder-gray-500 dark:focus:shadow-outline-gray dark:focus:placeholder-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:placeholder-gray-500 focus:bg-white focus:border-purple-300 focus:outline-none focus:shadow-outline-purple form-input"
//           type="text"
//           placeholder="Search for projects"
//           aria-label="Search"
//         />
//       </div>
//     </div>

//     {/* Profile and notifications */}
//     <ul className="flex items-center flex-shrink-0 space-x-6">
//       <li className="flex">
//         <button className="rounded-md focus:outline-none focus:shadow-outline-purple" onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} aria-label="Account">
//           <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
//             <path d="M5.05 8.555A4.05 4.05 0 019 4.5a4.05 4.05 0 013.95 4.055c0 2.25-1.8 4.995-3.9 5.865-2.1-.87-3.9-3.615-3.9-5.865z"></path>
//             <path d="M9 12a4 4 0 100-8 4 4 0 000 8z"></path>
//           </svg>
//         </button>
//       </li>
//     </ul>
//   </div>
// </header>
// {/* Popup for adding new project */}
// {showPopup && (
//   <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//     <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-4xl"> {/* Increased width of the popup */}
//       <h3 className="text-xl font-semibold mb-4">Create New Project</h3>
//       <form className="space-y-4">
//         <div>
//           <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
//             Project Title
//           </label>
//           <input
//             id="title"
//             name="title"
//             type="text"
//             value={newProject.title}
//             onChange={handleChange}
//             className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
//           />
//         </div>
//         <div>
//           <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
//             Project Description
//           </label>
//           <textarea
//             id="description"
//             name="description"
//             value={newProject.description}
//             onChange={handleChange}
//             className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
//             rows="3"
//           />
//         </div>
//         <div>
//           <label htmlFor="members" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
//             Members (comma separated)
//           </label>
//           <input
//             id="members"
//             name="members"
//             type="text"
//             value={newProject.members}
//             onChange={handleChange}
//             className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
//           />
//         </div>
//         <div>
//           <label htmlFor="progress" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
//             Progress
//           </label>
//           <input
//             id="progress"
//             name="progress"
//             type="number"
//             value={newProject.progress}
//             onChange={handleChange}
//             min="0"
//             max="100"
//             className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
//           />
//         </div>
//         <div className="flex justify-end space-x-4 mt-4">
//           <button
//             type="button"
//             onClick={() => setShowPopup(false)}
//             className="px-6 py-3 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 focus:outline-none"
//           >
//             Cancel
//           </button>
//           <button
//             type="button"
//             onClick={handleAddProject}
//             className="px-6 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:outline-none"
//           >
//             Add Project
//           </button>
//         </div>
//       </form>
//     </div>
//   </div>
// )}

// <div className='dash'>
// <div className="w-screen h-screen bg-gray-100">
//   <main className="pt-20 w-4/5 min-h-screen bg-white shadow-md">
//     <div className="px-0">
//       <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">
//         Dashboard
//       </h2>
//       {loading ? (
//   <p>Loading projects...</p>
// ) : Project.length > 0 ? (
//   Project.map((Project) => (
//     <ProjectCard
//       key={Project.id}
//       title={Project.title}
//       description={Project.description}
//       members={Project.members}
//       progress={Project.progress}
//     />
//   ))
// ) : (
//   <p className="text-gray-600">No projects to display. Click "Add Project" to get started!</p>
// )}
//     </div>
//   </main>
// </div>
// </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useState, useEffect } from "react";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import AppBar from "../components/AppBar";
import Sidebar from "../components/Sidebar";
import "./dashboard.css";
import axios from '../utils/HandleApi';
import CreateProject from "../createproject/CreateProject";
// import CreateNewTask from "./createprojet/createnewtask.jsx";

const UserDashboard = ({memberId}) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false); // État pour contrôler l'ouverture du popup


  // Fetch projects from API
//   const fetchProjectsByMember = async (memberId) => {
//     try {
//       const response = await axios.get(`/projects/member/${memberId}`); // Vérifiez bien que `memberId` est défini.
//       setProjects(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Erreur lors de la récupération des projets:', error);
//       console.log(memberId);
      
//       setError(error.response?.data?.message || 'Erreur lors de la récupération des projets');
//       setLoading(false);
//     }
//   };
const fetchProjectsByMember = async (memberId) => {
    try {
        // Send the request to the backend to get projects for the specific member
        const response = await axios.get(`/projects/member/${memberId}`);
        console.log('Projets récupérés:', response.data);

        // Set the filtered projects to the state
        setProjects(response.data);
    } catch (error) {
        console.error('Erreur lors de la récupération des projets:', error);
        const errorMessage = error.response 
            ? error.response?.data?.message || 'Erreur lors de la récupération des projets'
            : 'Erreur réseau, impossible de joindre le serveur';
        setError(errorMessage);
    }



};



  
  useEffect(() => {
    
    if (memberId) {
        fetchProjectsByMember(memberId);
    }
  }, []);
  

  const openCreateProjectModal = () => {
    setIsCreateProjectOpen(true);
    console.log("model ouvert");
    console.log("isCreateProjectOpen:", isCreateProjectOpen); // Ouvrir le modal
  };

  const closeCreateProjectModal = () => {
    setIsCreateProjectOpen(false); 
    console.log("model ferme"); // Fermer le modal
  };


  return (
    
    <div className="app-container">
      <AppBar />
      {/* Bouton pour ouvrir le modal */}
      
      <div className="app-content">
        <Sidebar />
 
        
        <div className="task-list1">
          
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            members={project.members}
            progress={project.progress}
          />
        ))}
        </div> 
      </div>
      {/* {selectedProject && (
        <>
          <div className="popup-overlay" onClick={closePopup}></div>
          <TaskDetailsPopup
              task={selectedProject}
              onClose={closePopup}
              onMarkAsDone={() => updateTaskStatus(selectedTask.id, "completed")}
              onMarkAsInProgress={() => updateTaskStatus(selectedTask.id, "to do")} // Pass the handler
/>
        </>
      )} */}
    </div>
  );
};

export default UserDashboard;
