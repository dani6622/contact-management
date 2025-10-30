const asyncHandler = require("express-async-handler");
const Contact = require("../Models/contactModels");

const getallContacts = asyncHandler(async (req, res) => {
    
    
    const contacts = await Contact.find({user_id:req.user.id});
    res.status(200);
    res.json(contacts);
});

const postContact = asyncHandler(async(req,res)=>{

    const {name,email,phone}=req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All fields are mandatory!");

    }
    
    const existingContact = await Contact.findOne({email});
    if(existingContact){
            res.status(400);
            throw new Error("Contact with this email already exists");
    }

        const contact = await Contact.create({
            name,
            email,
            phone,
            user_id:req.user.id
        });

        res.status(201).json(contact);
    


});

const getContactbyId = asyncHandler(async(req,res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found")
    }

    else{
        res.status(200);
        res.json({message: `Contact for Id: ${req.params.id}`, contact});
    }
});

const updateContact = asyncHandler(async(req,res)=>{
    
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found")
    }

    else{
        console.log("Updating contact:", req.body);
        const updatedContact = await Contact.findByIdAndUpdate(req.params.id, 
            req.body,
             { new: true }
            );
        res.status(200);
        res.json({message:"Contact updated:", updatedContact});
    }
})

const deleteContact = asyncHandler(async(req,res)=>{
     const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found")
    }
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200);
    res.json({message:`Contact with id ${req.params.id} deleted successfully`,contact});
})


module.exports = { 
    getallContacts,
    postContact,
    getContactbyId,
    updateContact,
    deleteContact
};