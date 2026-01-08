const express=require('express');
const app=express();
const cookieSession=require('cookie-session');
app.use(
  cookieSession({
    name:"mycookie",
    keys:["mysecretKey123"],
    maxAge: 60*1000
  })
);

let activeSessions= new Set();

app.use((req,res,next)=>{
  if(!req.session.id)
    req.session.id=new Date()+Math.random();
  activeSessions.add(req.session.id);
  next();
});

app.use(express.static("public"));

app.post('/count',(req,res)=>{
  res.send(`<h2>Count: ${activeSessions.size}</h2>`)
})
app.listen(4000,()=>
console.log("Server running on localhost:4000"));