const http=require('http');
const url=require('url');
const fs=require('fs');
const path=require('path');
function factorial(n){
  if(n<0) return "invalid input";
  let fact=1;
  for(let i=1;i<=n;i++){
    fact*=i;
  }
return fact;
}
const server=http.createServer((req,res)=>{
  if(req.url==="/"){
    const filePath=path.join(__dirname,"public","index.html");
    fs.readFile(filePath,(err,data)=>{
      res.writeHead(200,{'Content-Type':'text/html'});
      res.end(data);
    });
  }
  else{
  const query=url.parse(req.url,true).query;
  const num=parseInt(query.number);
  res.writeHead(200,{'Content-Type':'text/html'});
  if(!isNaN(num)){
    res.end(`<h2>Factorial of ${num} is ${factorial(num)}</h2>`);
  }
  else{
    res.end("<h2>Please enter a valid number!</h2>");
  }}
});
server.listen(5000,()=>
console.log("Server running on localhost:5000"));