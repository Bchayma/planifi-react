//  const PlanifiModel = require('../models/project')

// //  module.exports.getPlanifi = async (req,res) => {
// //     const planifi = await PlanifiModel.find()
// //     res.send(planifi)
// //  }

// //  module.exports.savePlanifi = async (req,res) => {

// //     const {text} = req.body

// //     PlanifiModel
// //       .create({text})
// //       .then((data) => {
// //          console.log("added successsfully...");
// //          console.log(data)
// //          res.send(data)
// //     })
// //  }

// //  module.exports.updatePlanifi = async (req,res) => {
// //    const{_id, text} = req.body
// //    PlanifiModel
// //    .findByIdAndUpdate(_id, {text})
// //    .then(()=> res.send("updated successfullly..."))
// //    .catch((err) => console.log(err))
// //  }

// //  module.exports.deletePlanifi = async (req,res) => {
// //    const{_id} = req.body
// //    PlanifiModel
// //    .findByIdAndDelete(_id)
// //    .then(()=> res.send("Deleted successfullly..."))
// //    .catch((err) => console.log(err))
// //  }

// const ProjectModel = require('../models/project');

// // Récupérer tous les projets
// module.exports.getProjects = async (req, res) => {
//     try {
//         const projects = await ProjectModel.find();
//         res.status(200).send(projects);
//     } catch (error) {
//         console.error("Error fetching projects:", error);
//         res.status(500).send({ message: "Error fetching projects", error });
//     }
// };

// // Créer un nouveau projet
// module.exports.saveProject = async (req, res) => {
//     const { title, type, description, startDate, dueDate, tasks } = req.body;

//     try {
//         const newProject = await ProjectModel.create({
//             title,
//             type,
//             description,
//             startDate,
//             dueDate,
//             tasks,
//         });
//         console.log("Project added successfully:", newProject);
//         res.status(201).send(newProject);
//     } catch (error) {
//         console.error("Error saving project:", error);
//         res.status(400).send({ message: "Error saving project", error });
//     }
// };

// // Mettre à jour un projet
// module.exports.updateProject = async (req, res) => {
//     const { id } = req.params; // Identifiant du projet
//     const { title, type, description, startDate, dueDate, tasks } = req.body;

//     try {
//         const updatedProject = await ProjectModel.findByIdAndUpdate(
//             id,
//             { title, type, description, startDate, dueDate, tasks },
//             { new: true, runValidators: true }
//         );

//         if (!updatedProject) {
//             return res.status(404).send({ message: "Project not found" });
//         }

//         console.log("Project updated successfully:", updatedProject);
//         res.status(200).send(updatedProject);
//     } catch (error) {
//         console.error("Error updating project:", error);
//         res.status(400).send({ message: "Error updating project", error });
//     }
// };

// // Supprimer un projet
// module.exports.deleteProject = async (req, res) => {
//     const { id } = req.params;

//     try {
//         const deletedProject = await ProjectModel.findByIdAndDelete(id);

//         if (!deletedProject) {
//             return res.status(404).send({ message: "Project not found" });
//         }

//         console.log("Project deleted successfully:", deletedProject);
//         res.status(200).send({ message: "Project deleted successfully", project: deletedProject });
//     } catch (error) {
//         console.error("Error deleting project:", error);
//         res.status(400).send({ message: "Error deleting project", error });
//     }
// };

const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const ProjectModel = require('../models/project');
const TaskModel = require('../models/task');
const UserModel = require('../models/user');

// Récupérer tous les projets

module.exports.getProjects = async (req, res) => {
    try {
        // Trouver tous les projets et remplir les informations des membres
        const projects = await ProjectModel.find().populate("members", "fname lname email"); // Remplit les champs fname, lname et email des membres
        res.status(200).json(projects); // Renvoie la liste des projets
    } catch (error) {
        console.error("Erreur lors de la récupération des projets:", error);
        res.status(500).json({ message: "Erreur lors de la récupération des projets", error });
    }
};
// Créer un nouveau projet
module.exports.saveProject = async (req, res) => {
    const { title, type, description, dueDate, members } = req.body;

    // Valeurs par défaut
    const progress = req.body.progress || 0;  // Si progress n'est pas fourni, il est initialisé à 0
    const creationDate = req.body.creationDate || new Date();  // Si creationDate n'est pas fourni, il est initialisé à la date actuelle

    try {
        // Créer le projet avec les données reçues
        const newProject = await ProjectModel.create({
            title,
            type,
            description,
            dueDate,
            members,
            progress,
            creationDate,
        });

        // console.log("Project added successfully:", newProject);
        // res.status(201).send(newProject);  // Retourner le projet créé

     // Sauvegarder le project dans la base de données
    const savedProject = await newProject.save();

    res.status(201).json({
      message: 'projet créé avec succès',
      user: savedProject,
    });

    } catch (error) {
        console.error("Error saving project:", error);
        res.status(400).send({ message: "Error saving project", error });
    }
};

// Mettre à jour un projet
module.exports.updateProject = async (req, res) => {
    const { id } = req.params;  // Récupère l'id du projet à partir des paramètres de l'URL
    const { title, type, description, startDate, dueDate, tasks, members } = req.body;

    try {
        const updatedProject = await ProjectModel.findByIdAndUpdate(
            id,
            { title, type, description, startDate, dueDate, tasks, members },
            { new: true, runValidators: true }  // Retourne le projet mis à jour
        );

        if (!updatedProject) {
            return res.status(404).send({ message: "Project not found" });
        }

        console.log("Project updated successfully:", updatedProject);
        res.status(200).send(updatedProject);  // Retourne le projet mis à jour
    } catch (error) {
        console.error("Error updating project:", error);
        res.status(400).send({ message: "Error updating project", error });
    }
};

// Supprimer un projet
module.exports.deleteProject = async (req, res) => {
    const { id } = req.params;  // Récupère l'id du projet à supprimer

    try {
        const deletedProject = await ProjectModel.findByIdAndDelete(id);  // Supprimer le projet

        if (!deletedProject) {
            return res.status(404).send({ message: "Project not found" });
        }

        console.log("Project deleted successfully:", deletedProject);
        res.status(200).send({ message: "Project deleted successfully", project: deletedProject });
    } catch (error) {
        console.error("Error deleting project:", error);
        res.status(400).send({ message: "Error deleting project", error });
    }
};

// Ajouter une tâche à un projet
module.exports.addTaskToProject = async (req, res) => {
    const { projectId, taskId } = req.body;

    try {
        const project = await ProjectModel.findById(projectId);
        const task = await TaskModel.findById(taskId);

        if (!project || !task) {
            return res.status(404).send({ message: "Project or Task not found" });
        }

        // Ajouter la tâche au projet
        project.tasks.push(task._id);
        await project.save();

        console.log(`Task ${taskId} added to project ${projectId}`);
        res.status(200).send(project);
    } catch (error) {
        console.error("Error adding task to project:", error);
        res.status(400).send({ message: "Error adding task to project", error });
    }
};

// Ajouter un membre à un projet
module.exports.addMemberToProject = async (req, res) => {
    const { projectId, memberId } = req.body;

    try {
        const project = await ProjectModel.findById(projectId);
        const member = await UserModel.findById(memberId);

        if (!project || !member) {
            return res.status(404).send({ message: "Project or Member not found" });
        }

        // Ajouter le membre au projet
        project.members.push(member._id);
        await project.save();

        console.log(`Member ${memberId} added to project ${projectId}`);
        res.status(200).send(project);
    } catch (error) {
        console.error("Error adding member to project:", error);
        res.status(400).send({ message: "Error adding member to project", error });
    }
};

// Supprimer une tâche d'un projet
module.exports.removeTaskFromProject = async (req, res) => {
    const { projectId, taskId } = req.body;

    try {
        const project = await ProjectModel.findById(projectId);

        if (!project) {
            return res.status(404).send({ message: "Project not found" });
        }

        // Supprimer la tâche du projet
        project.tasks = project.tasks.filter(task => task.toString() !== taskId);
        await project.save();

        console.log(`Task ${taskId} removed from project ${projectId}`);
        res.status(200).send(project);
    } catch (error) {
        console.error("Error removing task from project:", error);
        res.status(400).send({ message: "Error removing task from project", error });
    }
};

// Supprimer un membre d'un projet
module.exports.removeMemberFromProject = async (req, res) => {
    const { projectId, memberId } = req.body;

    try {
        const project = await ProjectModel.findById(projectId);

        if (!project) {
            return res.status(404).send({ message: "Project not found" });
        }

        // Supprimer le membre du projet
        project.members = project.members.filter(member => member.toString() !== memberId);
        await project.save();

        console.log(`Member ${memberId} removed from project ${projectId}`);
        res.status(200).send(project);
    } catch (error) {
        console.error("Error removing member from project:", error);
        res.status(400).send({ message: "Error removing member from project", error });
    }
};
module.exports.getprojectbymemberid = async (req, res) => {
    try {
        const { memberId } = req.params;

        // Vérifier si le memberId est valide
        if (!mongoose.Types.ObjectId.isValid(memberId)) {
            return res.status(400).json({ message: "ID du membre invalide." });
        }

        // Convertir memberId en ObjectId pour la comparaison
        const objectIdMember = mongoose.Types.ObjectId(memberId);

        // Chercher les projets où memberId est dans le tableau members
        const projects = await ProjectModel.find({ 
            members: objectIdMember 
        }).populate("members", "name email"); // Populate pour récupérer des infos des membres

        console.log("Projets récupérés :", projects);

        // Si aucun projet n'est trouvé
        if (projects.length === 0) {
            return res.status(404).json({ message: "Aucun projet trouvé pour ce membre." });
        }

        // Retourner les projets trouvés
        res.json(projects);
    } catch (error) {
        console.error("Erreur lors de la récupération des projets :", error);
        res.status(500).json({ message: "Erreur lors de la récupération des projets pour le membre" });
    }
};

module.exports.signIn = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if the user exists
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        // Generate a JWT token
        const token = jwt.sign({ id: user._id, role: user.role }, 'secret_key', { expiresIn: '1h' });

        // Respond with success and user role
        res.status(200).json({
            success: true,
            message: 'Login successful',
            role: user.role,
            redirect: user.role === 'Admin' ? '/dashboard' : '/dashboard',
            token,
        });
    } catch (error) {
        console.error('Error during sign-in:', error);
        res.status(500).json({ success: false, message: 'Server error', error });
    }
};
