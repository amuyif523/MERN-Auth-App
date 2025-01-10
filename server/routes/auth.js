const express = require('express');
const router = express.Router();
router.post('/register', (req, res) => res.send('Register Route'));
router.post('/login', (req, res) => res.send('Login Route'));
// @route   POST api/auth/login
// @desc    Authenticate user & get token
module.exports = router;
