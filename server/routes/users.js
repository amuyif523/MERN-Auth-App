const express = require('express');
const router = express.Router();
const { getMe } = require('../controllers/userController');
const auth = require('../middlewares/authMiddleware');

// @route   GET api/users/me
// @desc    Get current user data
router.get('/me', auth, getMe);

module.exports = router;
