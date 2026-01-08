const express=require('express');
const app=express();
const path=require('path');
app.use(express.urlencoded({extended:true}));


app.get('/',(req,res)=>{
  res.sendFile(path.join(__dirname,'index.html'));
})
app.post('/convert',(req,res)=>{
  const f=parseFloat(req.body.fahrenheit);
  const c=(f-32)*5/9;
  res.send(`Celsius value is ${c.toFixed(2)} degreeCelcius`);
})
app.listen(3000,()=>
console.log("Server running on localhost:3000"));