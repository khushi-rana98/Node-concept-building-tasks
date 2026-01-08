const path=require('path');
const User=require('../models/User');

exports.getRegisterPage=(req,res)=>{
  res.sendFile(path.join(__dirname,'../registration.html'));
};

exports.registerUser=async (req,res)=>{
  const {name,email,password} =req.body;
  
  const user=new User({
    name,
    email,
    password
  });
  await user.save();
  res.send(`
    <script>
   alert("Registration successful!");
   window.location.href="/"
   </script>
    `)
}