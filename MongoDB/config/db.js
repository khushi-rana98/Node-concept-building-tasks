const mongoose=require('mongoose');
const connectDB= async()=>{
  try{
    await mongoose.connect("mongodb://127.0.0.1:27017/children");
    console.log("MongoDb connected!");
  }catch(err){
    console.log("Errors: ",err);
    process.exit(1);
  }
}
module.exports=connectDB;