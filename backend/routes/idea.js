const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ideaController = require('../controllers/ideaControllers');

router.post('/add', auth, ideaController.addIdea);
router.get('/', ideaController.getAllIdeas);
router.get('/my', auth, ideaController.getMyIdeas);
router.put('/update/:id', auth, ideaController.updateIdea);
router.delete('/delete/:id', auth, ideaController.deleteIdea);
router.post('/like/:id', auth, ideaController.likeIdea);
router.post('/comment/:id', auth, ideaController.commentIdea);

module.exports = router;
