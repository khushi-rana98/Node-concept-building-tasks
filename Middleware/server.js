const express=require('express');
const app=express();
app.use(express.urlencoded({extended:true}));

const arithmeticOperations=(req,res,next)=>{
  const num1=parseFloat(req.body.num);
  if(isNaN(num1)){
   return res.send("Enter a valid number yrr");
  }
  res.locals.res={
    original:num1,
    increment:num1+1,
    decrement:num1-1,
    square:num1*num1
  };
  next();
}
app.get('/',(req,res)=>{
  res.sendFile(__dirname+'/index.html');
})
app.post('/submit',arithmeticOperations,(req,res)=>{
  const results=res.locals.res;
  res.send(`
    <h2>Results</h2>
    <p>Original Number: ${results.original}</p>
    <p>Incremener: ${results.increment}</p>
    <p>Decrement: ${results.decrement}</p>
    <p>Square: ${results.square}</p>
    <a href="/">goback</a>
    `);

})
app.listen(3000,()=>
console.log("Server running on localhost:3000"));