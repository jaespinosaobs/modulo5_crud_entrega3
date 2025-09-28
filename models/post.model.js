const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const postSchema = new Schema({
  id: {
    type: String,
    unique: true,
    sparse: true
  },
  
  title: {
    type: String,
    required: [true, 'El título es requerido'],
    minlength: [5, 'El título debe tener más de 5 caracteres'],
    trim: true
  },
  
  text: {
    type: String,
    required: [true, 'El texto es requerido'],
    minlength: [5, 'El texto debe tener más de 5 caracteres']
  },
  
  author: {
    type: String,
    required: [true, 'El autor es requerido'],
    trim: true
  },
  
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true,
  versionKey: false
});


const Post = mongoose.model('Post', postSchema);

module.exports = Post;