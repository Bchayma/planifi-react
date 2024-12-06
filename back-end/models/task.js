const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    member: {
      type: mongoose.Schema.Types.ObjectId, // Reference to the User model
      ref: 'User',
      required: true, 
    },
    project: {
      type: mongoose.Schema.Types.ObjectId, // Reference to the Project model
      ref: 'Project',
      required: true, 
    },
    status: {
      type: String,
      enum: ['To Do', 'Completed'],
      default: 'To Do', 
    },
    dueDate: {
      type: Date,
      required: true, 
    },
    createdAt: {
      type: Date,
      default: Date.now, 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);
