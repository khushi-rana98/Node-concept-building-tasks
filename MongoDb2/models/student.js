const mongoose=require('mongoose');
const studentSchema=new mongoose.Schema({
  sid:Number,
  Name:String,
  Subject:String,
  Branch:String,
  Marks:Number
});
module.exports = mongoose.model("student",studentSchema);