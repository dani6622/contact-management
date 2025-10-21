const express = require('express');
const {registeruser, loginuser, currentuser} = require('../controllers/usercontrollers.js');
const {validatetoken} = require('../middlewares/validatetokenhandler.js');

const router = express.Router();

router.post('/register', registeruser)

router.post('/login', loginuser);

router.get('/current', validatetoken, currentuser);

module.exports = router;