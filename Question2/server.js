const express=require('express');
const app=express();

app.use(express.static("public"));

app.use(express.urlencoded({extended:true}));

function result(req,res,next){
  const num1=parseFloat(req.body.num1);
  const num2=parseFloat(req.body.num2);

  if(isNaN(num1) || isNaN(num2)){
    return res.send("Please enter valid numbers");
  }

  res.locals.results={
    sum: num1+num2,
    difference:num1-num2,
    product: num1*num2,
    divide: num2!==0? num1/num2  : "Infinity / cannot divide by zero"
  };
  next();
}

app.post('/calculate',result,(req,res)=>{
  const r=res.locals.results;
  res.send(`
    <h2>Results: </h2>
    <p>Addition: ${r.sum}</p>
    <p>Subtraction:  ${r.difference}</p>
    <p>Multiplication:  ${r.product}</p>
    <p>Divide: ${r.divide}</p>
    <a href="/">GO back</a>
    `)
})

app.listen(4000,()=>
console.log("Server running on localhost:4000"));