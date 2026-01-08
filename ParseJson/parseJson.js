const fs = require('fs');
fs.readFile("data.json",'utf-8',(err,data)=>{
  if(err){
    console.log("Error in loading file ",err);
    return;
  }
  const jsonData = JSON.parse(data);
  console.log("JSON file Content: ");
  console.log(jsonData);

});