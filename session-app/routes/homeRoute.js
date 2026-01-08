const express=require('express');
const router=express.Router();
router.get('/',(req,res)=>{
  if(!req.session.count){
    req.session.count=1;
  }
  else{
    req.session.count++;
  }

  res.send(`
    <h2>Welcome to Home Page</h2>
    <p>You have visited this page: ${req.session.count} times</p>
   <a href='/logout'>Logout</a>
    `)
});
module.exports=router;