const express = require("express");
const dotenv = require("dotenv").config();
const contactsroutes=require("./routes/contactsroutes.js");
const usersroutes=require("./routes/usersroutes.js");
const {errorhandlers}=require("./middlewares/errorhandlers.js");
const connectdb = require("./config/db_connection.js");

connectdb();
const app = express();

const port = process.env.port || 5001; 

app.use(express.json());
app.use("/api/contacts",contactsroutes);
app.use("/api/users",usersroutes);
app.use(errorhandlers);
 

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})
