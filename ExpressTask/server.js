const express= require('express');
const app=express();

app.get('/node',(req,res)=>{
  res.send("This is ETP INT222");
});
app.get('/angular',(req,res)=>{
res.send("This is ETP INT219");
});
app.listen(3000,()=>
console.log("Server running on localhost:3000"));