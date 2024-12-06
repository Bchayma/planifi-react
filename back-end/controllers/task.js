const TaskModel = require('../models/task');

// Récupérer toutes les tâches
module.exports.getTasks = async (req, res) => {
    try {
        const tasks = await TaskModel.find()
            .populate('member', 'name email') // Populate des membres
            .populate('project', 'title'); // Populate du projet
        res.status(200).json({ success: true, data: tasks });
    } catch (error) {
        console.error("Error fetching tasks:", error.message);
        res.status(500).json({ success: false, message: "Error fetching tasks", error: error.message });
    }
};

// // Créer une nouvelle tâche
// module.exports.saveTask = async (req, res) => {
//     const { title, type, description, member, project, dueDate } = req.body;
//     console.log("Données reçues :", req.body);
//     // Validation côté serveur
//     if (!title || !type || !description || !member || !project || !dueDate) {
//         return res.status(400).json({
//             success: false,
//             message: "All required fields el kolll (title, type, description, member, project, dueDate) must be provided",
//         });
//     }

//     try {
//         const newTask = await TaskModel.create({
//             title,
//             type,
//             description,
//             member,
//             project,
//             dueDate,
//         });

//         console.log("Task added successfully:", newTask);
//         res.status(201).json({ success: true, data: newTask });
//     } catch (error) {
//         console.error("Error saving task:", error.message);
//         res.status(400).json({ success: false, message: "Error saving task", error: error.message });
//     }
// };
module.exports.saveTask = async (req, res) => {
    const tasks = req.body; // Supposons que req.body contient un tableau de tâches

    if (!Array.isArray(tasks) || tasks.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Le payload doit contenir un tableau de tâches.",
        });
    }

    // Validation des champs pour chaque tâche
    const invalidTasks = tasks.filter(
        (task) =>
            !task.title || !task.type || !task.description || !task.member || !task.project || !task.dueDate
    );

    if (invalidTasks.length > 0) {
        return res.status(400).json({
            success: false,
            message: "Toutes les tâches doivent avoir les champs requis (title, type, description, member, project, dueDate).",
        });
    }

    try {
        // Enregistrer toutes les tâches
        const savedTasks = await Promise.all(
            tasks.map((task) => TaskModel.create(task))
        );

        console.log("Tâches ajoutées avec succès :", savedTasks);
        res.status(201).json({
            success: true,
            message: "Toutes les tâches ont été ajoutées avec succès.",
            data: savedTasks,
        });
    } catch (error) {
        console.error("Erreur lors de l'enregistrement des tâches :", error.message);
        res.status(500).json({
            success: false,
            message: "Erreur lors de l'enregistrement des tâches.",
            error: error.message,
        });
    }
};


// Mettre à jour une tâche
module.exports.updateTask = async (req, res) => {
    const { id } = req.params;
    const { title, type, description, member, project, status, dueDate } = req.body;

    if (!id) {
        return res.status(400).json({ success: false, message: "Task ID is required" });
    }

    try {
        const updatedTask = await TaskModel.findByIdAndUpdate(
            id,
            { title, type, description, member, project, status, dueDate },
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({ success: false, message: "Task not found" });
        }

        console.log("Task updated successfully:", updatedTask);
        res.status(200).json({ success: true, data: updatedTask });
    } catch (error) {
        console.error("Error updating task:", error.message);
        res.status(400).json({ success: false, message: "Error updating task", error: error.message });
    }
};

  
// Supprimer une tâche
module.exports.deleteTask = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ success: false, message: "Task ID is required" });
    }

    try {
        const deletedTask = await TaskModel.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({ success: false, message: "Task not found" });
        }

        console.log("Task deleted successfully:", deletedTask);
        res.status(200).json({ success: true, message: "Task deleted successfully", data: deletedTask });
    } catch (error) {
        console.error("Error deleting task:", error.message);
        res.status(400).json({ success: false, message: "Error deleting task", error: error.message });
    }
};
