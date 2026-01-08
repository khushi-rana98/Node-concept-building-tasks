const mongoose=require('mongoose');
const connectDB= async()=>{
  try{
    await mongoose.connect('mongodb://127.0.0.1:27017/studentdetailsdb');
    console.log("MongoDB connected!");
  }catch(err){
    console.log("Error connecting to DB: ",err.message);
    process.exit(1);
  }
}
module.exports=connectDB