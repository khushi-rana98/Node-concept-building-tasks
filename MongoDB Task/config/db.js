const mongoose=require('mongoose');
const connectDB=async()=>{
  try{
   await mongoose.connect('mongodb://127.0.0.1:27017/examdb3');
    console.log("Mongo Db connected!");
  }catch(err){
    console.log("Error in connection:",err.message);
    process.exit(1);
  }
}
module.exports=connectDB;