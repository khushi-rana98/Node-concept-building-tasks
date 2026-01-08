const express= require('express');
const cookieSession =require('cookie-session');
const homeRoute= require('./routes/homeRoute');
const app=express();

app.use(
  cookieSession({
    name:"mysession",
    keys:["mysecretkey123"],
    maxAge:24*60*60*1000
  })
);

app.use('/home',homeRoute);

app.get('/logout',(req,res)=>{
req.session=null;
res.send("Logged out");
});

app.listen(3000,()=>
console.log("Server running on localhost:3000"));
