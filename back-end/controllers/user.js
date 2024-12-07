const User = require('../models/user'); // Chemin vers ton modèle User

// Créer un utilisateur
exports.createUser = async (req, res) => {
  try {
    const { role, fname, lname, email, password, phone } = req.body;

    // Créer un nouvel utilisateur
    const newUser = new User({
      role,
      fname,
      lname,
      email,
      password,
      phone,
    });

    // Sauvegarder l'utilisateur dans la base de données
    const savedUser = await newUser.save();

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      user: savedUser,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
module.exports.saveUser = async (req, res) => {
  const { fname, lname, email, password, phone, role } = req.body;

  try {
      const newUser = await UserModel.create({ fname, lname, email, password, phone, role });
      console.log("User added successfully:", newUser);
      res.status(201).send(newUser);
  } catch (error) {
      console.error("Error saving user:", error);
      res.status(400).send({ message: "Error saving user", error: error.message || error });
  }
};
// Récupérer tous les utilisateurs
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un utilisateur par ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour un utilisateur
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedUser = await User.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    res.status(200).json({
      message: 'Utilisateur mis à jour avec succès',
      user: updatedUser,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Supprimer un utilisateur
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getUserById = async (req, res) => {
  const userId = req.params.id; // Get user ID from the URL parameter
  try {
    const user = await User.findById(userId); // Find the user by ID
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user); // Return the user data
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};