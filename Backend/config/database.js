const mongoose = require("mongoose");

require("dotenv").config();

exports.DB_Connect = async()=>{
   await mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(()=>{
        console.log("Database connected successfully");
    })
    .catch((err)=>{
        console.log(err);
        console.log("Database connection failed");
        process.exit(1);
    })
}