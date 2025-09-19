const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  creationDate: {
    type: Date,
    default: Date.now,
  },
  completedDate: {
    type: Date,
  },
});

// Pour utiliser notre schéma de données, on doit l'exporter
module.exports = mongoose.model("Todo", todoSchema);
