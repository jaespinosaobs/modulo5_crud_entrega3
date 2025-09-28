const Post = require('../models/post.model');

exports.createPost = async (req, res) => {
  try {
    const { title, text, author } = req.body;
    
    const newPost = new Post({
      title,
      text,
      author,
      createdBy: req.user._id
    });
    
    const savedPost = await newPost.save();
    
    res.status(201).json(savedPost);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Error de validación',
        errors: Object.values(error.errors).map(err => err.message)
      });
    }
    
    res.status(500).json({
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      message: 'Error al obtener los posts',
      error: error.message
    });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const post = await Post.findById(id)
      .populate('createdBy', 'name email');
    
    if (!post) {
      return res.status(404).json({
        message: 'Post no encontrado'
      });
    }
    
    res.status(200).json(post);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        message: 'Post no encontrado'
      });
    }
    
    res.status(500).json({
      message: 'Error al obtener el post',
      error: error.message
    });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      updateData,
      { 
        new: true,
        runValidators: true
      }
    );
    
    if (!updatedPost) {
      return res.status(404).json({
        message: 'Post no encontrado'
      });
    }
    
    res.status(200).json(updatedPost);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Error de validación',
        errors: Object.values(error.errors).map(err => err.message)
      });
    }
    
    if (error.name === 'CastError') {
      return res.status(404).json({
        message: 'Post no encontrado'
      });
    }
    
    res.status(500).json({
      message: 'Error al actualizar el post',
      error: error.message
    });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedPost = await Post.findByIdAndDelete(id);
    
    if (!deletedPost) {
      return res.status(404).json({
        message: 'Post no encontrado'
      });
    }
    
    res.status(204).send();
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        message: 'Post no encontrado'
      });
    }
    
    res.status(500).json({
      message: 'Error al eliminar el post',
      error: error.message
    });
  }
};

