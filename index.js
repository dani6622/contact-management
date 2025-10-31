const express = require('express');
const contactRoutes = require('./Routes/contactRoutes');
const UserRoutes = require('./Routes/userRoutes');
const connectDB = require('./dbConnection');
const errorHandlers = require('./Middlewares/errorHandlers');
const cookieParser = require("cookie-parser");
require('dotenv').config();


 connectDB();

const app = express();
const port = 3000;

app.use(express.json());
app.use(cookieParser());
app.use('/api/contacts', contactRoutes);
app.use('/api/users', UserRoutes);
app.use(errorHandlers);

app.listen(port, () =>{
    console.log(`Server is running on http://localhost:${port}`);
});