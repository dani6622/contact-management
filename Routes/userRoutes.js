const express = require('express');
const router = express.Router();
const { registerUser, login, currentUser, refreshAccessToken, forgotPassword, verifyOtp, updatePassword } = require('../Controllers/userControllers');
const { validateToken } = require('../Middlewares/validateTokenHandler');

router.post('/register', registerUser);
router.post('/login', login);
router.get('/current',validateToken, currentUser);
router.post('/refresh',refreshAccessToken);

router.post('/forgotpassword',forgotPassword);
router.post('/verifyOTP',verifyOtp);
router.post('/updatePassword',updatePassword);

module.exports = router;