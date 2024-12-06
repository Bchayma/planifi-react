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
const { getProjects, saveProject, updateProject, deleteProject } = require('../controllers/planifiController');
const { saveTask,getTasks ,updateTask} = require('../controllers/task');
const { createUser, getUsers } = require('../controllers/user');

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
// Créer un nouveau user
router.post('/users', createUser);

// Mettre à jour un projet
router.put('/projects/:id', updateProject);

// Supprimer un projet
router.delete('/projects/:id', deleteProject);

// Mettre à jour une tâche (ajout de la route PUT)
router.put('/tasks/:id', updateTask);

module.exports = router;

