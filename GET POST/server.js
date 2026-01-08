const express=require('express');
const path=require('path');
const app=express();

app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
  res.sendFile(path.join(__dirname,'index.html'));
});

app.post('/submit',(req,res)=>{
  const  name=req.body.name;
  res.send(`Hellp ${name} , data received using POST method`);
});

app.listen(3000,()=>
console.log("Server running on localhost:3000"));