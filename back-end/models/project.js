// // const mongoose = require('mongoose')

// // const planifiSchema = new mongoose.Schema({
// //     text: {
// //         type: String,
// //         require: true
// //     }
// // })

// // module.exports = mongoose.model('planifi', planifiSchema)
// const express = require('express');
// const router = express.Router();
// const Project = require('./project');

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
const mongoose = require('mongoose');

// Schéma pour une tâche individuelle
const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true, // Le titre de la tâche est obligatoire
    },
    
});

// Schéma pour un projet
const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true, // Le titre du projet est obligatoire
    },
    type: {
        type: String,
        required: true, // Le type de projet est obligatoire (e.g., Web, Mobile)
    },
    description: {
        type: String,
        required: true, // La description du projet est obligatoire
    },
    startDate: {
        type: Date,
        required: true, // La date de début est obligatoire
    },
    endDate: {
        type: Date,
        required: true, // La date de fin est obligatoire
    },
    tasks: [taskSchema], // Liste des tâches liées au projet
}, {
    timestamps: true, // Ajoute les champs createdAt et updatedAt automatiquement
});

// Exportation du modèle
module.exports = mongoose.model('Project', projectSchema);
