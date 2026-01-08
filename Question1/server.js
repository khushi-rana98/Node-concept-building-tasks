const express=require('express');
const path=require('path');
const fs=require('fs');

const app=express();

app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));

app.post('/download',(req,res)=>{
  const fileName=req.body.fileName;
  const filePath=path.join(__dirname,'students',fileName);

  if(fs.existsSync(filePath)){

    res.download(filePath,fileName,(err)=>{
      if(err){
        res.status(500).send("Error in downloading file");
      }
    });
  }
  else
    res.status(404).send('File not found!');
})

app.listen(3000,()=>{
  console.log("Server running on localhost:3000");
})