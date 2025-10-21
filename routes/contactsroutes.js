const express = require('express'); 
const router = express.Router();
const {validatetoken} = require("../middlewares/validatetokenhandler.js");
const {getcontact, postcontact, updatecontact, deletecontact, getcontactbyid}=require("../controllers/contactcontroller.js");


router.use(validatetoken);

router.get("/",getcontact);

router.post("/",postcontact);

router.put("/:id",updatecontact);

router.delete("/:id",deletecontact);

router.get("/:id",getcontactbyid);



module.exports = router;
