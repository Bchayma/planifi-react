// // const { Router } = require("express");
// // const { getPlanifi,savePlanifi } = require("../controllers/planifiController");

// // const router = Router()
// // router.get('/',getPlanifi)
// // router.post('/save',savePlanifi)

// // module.exports = router;
// const express = require('express');
// const router = express.Router();
// // const Project = require('../models/project');

// // Créer un projet
// router.post('/projects', async (req, res) => {
//   try {
//     const newProject = new Project(req.body);
//     await newProject.save();
//     res.status(201).json({ message: 'Projet créé avec succès', project: newProject });
//   } catch (error) {
//     res.status(500).json({ message: 'Erreur lors de la création du projet', error });
//   }
// });

// // Récupérer tous les projets
// router.get('/projects', async (req, res) => {
//   try {
//     const projects = await Project.find();
//     res.status(200).json(projects);
//   } catch (error) {
//     res.status(500).json({ message: 'Erreur lors de la récupération des projets', error });
//   }
// });

// // Récupérer un projet spécifique
// router.get('/projects/:id', async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id);
//     if (!project) {
//       return res.status(404).json({ message: 'Projet non trouvé' });
//     }
//     res.status(200).json(project);
//   } catch (error) {
//     res.status(500).json({ message: 'Erreur lors de la récupération du projet', error });
//   }
// });

// // Supprimer un projet
// router.delete('/projects/:id', async (req, res) => {
//   try {
//     await Project.findByIdAndDelete(req.params.id);
//     res.status(200).json({ message: 'Projet supprimé avec succès' });
//   } catch (error) {
//     res.status(500).json({ message: 'Erreur lors de la suppression du projet', error });
//   }
// });

// module.exports = router;

const express = require('express');
const { getProjects, saveProject, updateProject, deleteProject,getprojectbymemberid, signIn} = require('../controllers/planifiController');
const { saveTask,getTasks ,updateTask} = require('../controllers/task');
const { createUser, getUsers,saveUser,updateUser,deleteUser ,getUserById} = require('../controllers/user');
const Project = require('../models/project');
const router = express.Router();

// Récupérer tous les projets
router.get('/projects', getProjects);
// Récupérer tous les users
router.get('/users', getUsers);
// Récupérer tous les tasks
router.get('/tasks', getTasks);

// Créer un nouveau projet
router.post('/projects', saveProject);
// Créer un nouveau task
router.post('/tasks', saveTask);
// Create a new user
router.post('/save_user', saveUser);

// Mettre à jour un projet
router.put('/projects/:id', updateProject);

// Supprimer un projet
router.delete('/projects/:id', deleteProject);

// Mettre à jour une tâche (ajout de la route PUT)
router.put('/tasks/:id', updateTask);
// Update a user (identified by email)
router.put('/update_user/:email', updateUser);

// Delete a user (identified by email)
router.delete('/delete_user/:email', deleteUser);
// router.get("/:id", userController.getUserById); // Get a single user by ID

router.get('/project-statistics', async (req, res) => {
    try {
      const projects = await Project.find(); // Fetch all projects
  
      // Calculate statistics
      const totalProjects = projects.length;
      const totalProgress = projects.reduce((acc, project) => acc + project.progress, 0);
      const averageProgress = totalProjects ? (totalProgress / totalProjects) : 0;
      const completedProjects = projects.filter(project => project.progress === 100).length;
      const ongoingProjects = totalProjects - completedProjects;
  
      // Send statistics to the frontend
      res.json({
        totalProjects,
        completedProjects,
        ongoingProjects,
        averageProgress,
      });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching project statistics', error: error.message });
    }
  });
  //router.get('/projects/member/:memberId',getprojectbymemberid );
  router.get('/projects/member/:memberId', async (req, res) => {
    try {
        const { memberId } = req.params;

        // Check if the memberId is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(memberId)) {
            return res.status(400).json({ message: 'ID du membre invalide.' });
        }

        // Find projects where the memberId is in the members array
        const projects = await Project.find({
            members: mongoose.Types.ObjectId(memberId),
        });

        // Return the filtered projects
        res.status(200).json(projects);
    } catch (error) {
        console.error('Erreur lors de la récupération des projets:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération des projets' });
    }
});
// Sign-In Route
router.post('/SignIn', signIn);
module.exports = router;

