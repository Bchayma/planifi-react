 const PlanifiModel = require('../models/project')

//  module.exports.getPlanifi = async (req,res) => {
//     const planifi = await PlanifiModel.find()
//     res.send(planifi)
//  }

//  module.exports.savePlanifi = async (req,res) => {

//     const {text} = req.body

//     PlanifiModel
//       .create({text})
//       .then((data) => {
//          console.log("added successsfully...");
//          console.log(data)
//          res.send(data)
//     })
//  }

//  module.exports.updatePlanifi = async (req,res) => {
//    const{_id, text} = req.body
//    PlanifiModel
//    .findByIdAndUpdate(_id, {text})
//    .then(()=> res.send("updated successfullly..."))
//    .catch((err) => console.log(err))
//  }

//  module.exports.deletePlanifi = async (req,res) => {
//    const{_id} = req.body
//    PlanifiModel
//    .findByIdAndDelete(_id)
//    .then(()=> res.send("Deleted successfullly..."))
//    .catch((err) => console.log(err))
//  }

const ProjectModel = require('../models/project');

// Récupérer tous les projets
module.exports.getProjects = async (req, res) => {
    try {
        const projects = await ProjectModel.find();
        res.status(200).send(projects);
    } catch (error) {
        console.error("Error fetching projects:", error);
        res.status(500).send({ message: "Error fetching projects", error });
    }
};

// Créer un nouveau projet
module.exports.saveProject = async (req, res) => {
    const { title, type, description, startDate, endDate, tasks } = req.body;

    try {
        const newProject = await ProjectModel.create({
            title,
            type,
            description,
            startDate,
            endDate,
            tasks,
        });
        console.log("Project added successfully:", newProject);
        res.status(201).send(newProject);
    } catch (error) {
        console.error("Error saving project:", error);
        res.status(400).send({ message: "Error saving project", error });
    }
};

// Mettre à jour un projet
module.exports.updateProject = async (req, res) => {
    const { id } = req.params; // Identifiant du projet
    const { title, type, description, startDate, endDate, tasks } = req.body;

    try {
        const updatedProject = await ProjectModel.findByIdAndUpdate(
            id,
            { title, type, description, startDate, endDate, tasks },
            { new: true, runValidators: true }
        );

        if (!updatedProject) {
            return res.status(404).send({ message: "Project not found" });
        }

        console.log("Project updated successfully:", updatedProject);
        res.status(200).send(updatedProject);
    } catch (error) {
        console.error("Error updating project:", error);
        res.status(400).send({ message: "Error updating project", error });
    }
};

// Supprimer un projet
module.exports.deleteProject = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedProject = await ProjectModel.findByIdAndDelete(id);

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
