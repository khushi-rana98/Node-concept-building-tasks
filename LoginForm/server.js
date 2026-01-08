const express=require('express');
const app=express();
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));

app.post('/student',(req,res)=>{
  const Student=req.body;
  res.send(`<h3>Student Name Received: ${Student.fName}</h3>`)
});
app.listen(3000,()=>
console.log("Server running on localhost:3000"));