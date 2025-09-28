const express = require('express');
const router = express.Router();
const postController = require('../controllers/post.controller');
const userController = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/users', userController.createUser);
router.post('/login', userController.login);

router.get('/posts', auth, postController.getAllPosts);
router.post('/posts', auth, postController.createPost);
router.get('/posts/:id', auth, postController.getPostById);
router.patch('/posts/:id', auth, postController.updatePost);
router.delete('/posts/:id', auth, postController.deletePost);

module.exports = router;