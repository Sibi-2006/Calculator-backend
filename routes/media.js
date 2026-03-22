const router = require('express').Router();
const mediaController = require('../controllers/mediaController');
const auth = require('../middleware/auth');

router.post('/upload', auth, mediaController.uploadMedia);
router.get('/', auth, mediaController.getMedia);
router.delete('/:id', auth, mediaController.deleteMedia);

module.exports = router;
