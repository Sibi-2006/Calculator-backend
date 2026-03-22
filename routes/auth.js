const router = require('express').Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/setup', authController.setup);
router.post('/login', authController.login);
router.put('/update-password', auth, authController.updatePassword);
router.delete('/clear-vault', auth, authController.clearVault);

module.exports = router;
