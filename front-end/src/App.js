// import { useState } from "react";
import {  useLocation } from "react-router-dom";
// import Topbar from "./pages/global/Topbar";
import DDashboard from "./createproject/dashboard1.jsx";




import { useEffect, useState } from "react";
import React from 'react'
import './App.css';
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import Dashboard from './pages/dashboard'
import UserDashboard from './pages/UserDashboard'
import MainProfile from "./admin_profile/MainProfile.jsx"
import axios from './utils/HandleApi';

import Userdashboard from "./components/UserDashboard.js";
import AllprojectsStatistics from "./components/AllProjectsStatistics.js"
import Dashboardutlisateur from './pages/dashboardutilisateur.js'
import Taskdutlisateur from './pages/taskutilisateur.js'



import {BrowserRouter,  Routes,Route} from 'react-router-dom'




function App() {
  const [userInfo, setUserInfo] = useState(null);
  const userEmail = "alice.smith@example.com"; // Static userEmail for testing, replace with dynamic if needed
  const memberId="6744490db24b9d53e3f0cf5d"

  // Function to handle updating userInfo
  const updateUserInfo = (updatedUser) => {
    setUserInfo(updatedUser);
  };
//   const fetchUser = async () => {
//     try {
//       const res = await axios.get('/users'); // Assurez-vous que l'URL est correcte
  
//       console.log("Response:", res);  // Vérifiez la réponse dans la console
      
//       if (res.status !== 200) {
//         console.error("Failed to fetch user, status:", res.status);
//         return;
//       }
  
//       // Traitez la réponse si elle est JSON
//       const data = res.data;
//       setUserInfo(data); // Assurez-vous que le format de la réponse est correct
//     } catch (error) {
//       console.error("Error fetching user data:", error);
//     }
//   };
//   useEffect(() => {
//     fetchUser();
// }, [userEmail]);

// useEffect(() => {
//   const fetchUser = async () => {
//     try {
//       const res = await axios.get('/users');  // Assurez-vous que l'URL de l'API est correcte
      
//       // Vérifiez le statut de la réponse
//       if (res.status === 200) {
//         const data = res.data; // Les données sont directement dans `res.data`
//         console.log("User Data:", data); // Vérifiez les données dans la console
//         const user = data.find(user => user.email === userEmail);
//         if (user) {
//           setUserInfo(user);  // Mettez à jour l'état avec les données de cet utilisateur
//         } else {
//           console.error('User with the specified email not found.');
//         }
       
//       } else {
//         console.error("Failed to fetch user, status:", res.status);
//       }
//     } catch (error) {
//       console.error("Error fetching user data:", error);
//     }
//   };

//   fetchUser();
// }, [userEmail]);


  return (
       
      <div>
    
      <Routes>
   
          <Route path="/" element={<Home />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard_user" element={<Dashboardutlisateur memberId={memberId} />} />
          <Route path="/task_user" element={<Taskdutlisateur />} />
          <Route path="/tasks" element={<UserDashboard />} />
          {/* <Route path="/dashboard1" element={<DDashboard />} />   */}
          <Route path="/profile" element={<MainProfile userInfo={userInfo} />} />
           
          <Route path="/users" element={<Userdashboard />} />
          <Route path="/project-statistics" element={<AllprojectsStatistics />} /> 
                
     
        </Routes>
     

    </div>
  );
}

export default App;

