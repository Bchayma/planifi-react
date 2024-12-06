const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define the User schema

const userSchema = new mongoose.Schema(
    {
      role: {
        type: String,
        enum: ['Admin', 'Employee'],  // Only these two values are allowed
        default: 'Employee',  // Default role is 'Employé'
      },
  
      fname: {
        type: String,
        trim: true,
        required: [true, 'Please add a first name'],
        maxlength: 32,
      },
  
      lname: {
        type: String,
        trim: true,
        required: [true, 'Please add a last name'],
        maxlength: 32,
      },
  
      email: {
        type: String,
        trim: true,
        required: [true, 'Please add an E-mail'],
        unique: true,
        match: [
          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
          'Please add a valid email address',
        ],
      },
  
      password: {
        type: String,
        required: [true, 'Please add a password'],
        minlength: [6, 'Password must be at least 6 characters'],
      },
  
      phone: {
        type: String,
        trim: true,
        required: [true, 'Please add a phone number'],
        unique: true,
        match: [
          /^(?:\+?\d{1,2}\s?)?(?:\(?\d{1,3}\)?[-.\s]?)?(\d{2}[-.\s]?)?(\d{3}[-.\s]?)?\d{3}$/, // Simple phone number regex pattern (adjustable)
          'Please add a valid phone number',
        ],
      },
    },
    { timestamps: true }
  );
  

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Verify password
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Export the User model
module.exports = mongoose.model('User', userSchema);