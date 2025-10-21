const asyncHandler=require("express-async-handler");
const Contact=require("../models/contact_schema.js");

//to get all contacts
const getcontact=asyncHandler(async(req,res)=>{
        const contact = await Contact.find({user_id:req.user.id});
        res.status(200).json(contact);
});

//to create contact
const postcontact= asyncHandler(async(req,res)=>{
    console.log(req.body);
    const {name,phone,email}=req.body;
    console.log(name,phone,email);
    if(!name || !phone || !email){
        res.status(400);
        throw new Error("Please fill all the details");
    }
    const contact = await Contact.create({
        name,
        phone,
        email,
        user_id:req.user.id
    });
    res.status(200).json({message:"contact created",contact});
});
//to update contact by id 
const updatecontact=asyncHandler(async(req,res)=>{

const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }

console.log(contact);
const updatedcontact = await Contact.findByIdAndUpdate(req.params.id,
    req.body,
    {new:true}
);
    res.status(200).json({message:"user updated",updatedcontact});
    
});


//to delete contact by id 
const deletecontact=asyncHandler(async(req,res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({message:`Deleted user with id ${req.params.id}`});
}); 


//to get contact by id
const getcontactbyid=asyncHandler(async(req,res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json({message:`Get contact with id ${req.params.id}`,contact});
});
module.exports={getcontact, postcontact, updatecontact, deletecontact, getcontactbyid};