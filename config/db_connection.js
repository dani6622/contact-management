const mongoose = require('mongoose');

const connectdb=async()=>{

    try{
        const connect=await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected:',connect.connection.host,connect.connection.name);
    }

    catch(err){
        console.log("error connecting to MongoDB:", err);
        process.exit(1);
}

}

module.exports=connectdb;