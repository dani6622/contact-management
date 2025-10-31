const express = require('express');
const router = express.Router();
const { getallContacts,postContact,getContactbyId, updateContact, deleteContact} = require('../Controllers/contactControllers');
const { validateToken } = require('../Middlewares/validateTokenHandler');

router.use(validateToken);

router.get('/', getallContacts);
router.post('/', postContact);
router.get('/:id', getContactbyId);
router.put('/:id',updateContact);
router.delete('/:id', deleteContact);


module.exports = router;
