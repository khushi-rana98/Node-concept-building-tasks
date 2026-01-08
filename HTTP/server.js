const http=require('http');
const server=http.createServer((req,res)=>{
  if(req.url==='/duplicate' && req.method==='GET'){
    const sourcePath =path.join(__dirname,'souce.txt');
    const destPath= path.join(__dirname,'duplicate.txt');
    fs.readFile(sourcePath,'utf8',(err,data)=>{
      if(err){
        res.writeHead(500,{'Content-Type':'text/plain'});
        res.end("Error in reading file");
        return;
      }
      fs.writeFile(destPath,data,(err)=>{
        if(err){
          res.writeHead(500,{'Content-Type':'text/plain'});
          res.end("Error in writing file");
          return;
        }
        else{
          res.writeHead(200,{'Content-Type':'text/plain'});
          res.end("File duplicate sucessfully!");
        }
      })
    });
  }else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Use /duplicate to copy the file");
  }
});
server.listen(3000,()=>
console.log("Server running on localhost:3000"));
