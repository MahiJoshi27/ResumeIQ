const mongoose = require("mongoose"); // mongoose ko import krna or srver ko database s connect krre hain.



async function connectDB() {

   try{
    await mongoose.connect(process.env.MONGO_URI) 
    console.log("Database connected successfully");
   } 
   
   catch (error) {
    console.log(error);
   }
}


module.exports = connectDB;