const eventEmitter=require('events');
const myEmitter=new eventEmitter();
const fs=require('fs');
myEmitter.on('calculate',(studentName,c1,c2,c3,c4,c5)=>{
  const percentage=((c1+c2+c3+c4+c5)/500)*100;
  const finalData=`student: ${studentName}, Percentage: ${percentage}`;
  console.log(finalData);

  fs.appendFile("data.txt",finalData,(err)=>
  {
    if(err){
      console.log("error in writing File: ",err);
      return;
    }
    console.log("Result stored successfully");
  })

});


myEmitter.emit('calculate',"ANANYA",65,87,98,54,23);
myEmitter.emit('calculate','AARADHYA',21,32,65,76,98);