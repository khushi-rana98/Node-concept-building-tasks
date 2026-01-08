// const fs=require('fs');
// const writeStream = fs.createWriteStream('sample.txt');
// function isPrime(n){
//   if(n<2) return false;
//   for(let i=2;i<Math.sqrt(n);i++){
//     if(n%i===0) return false;
//   }
//   return true;
// }
// for(let i=2;i<=100;i++){
//   if(isPrime(i)){
//     writeStream.write(i+ "/n");
//   }
// }
// writeStream.end(()=>{
//   console.log("Task completed: Primes up to 100 written in sample.txt")
// });

const fs=require('fs');
const writeStream=fs.createWriteStream('sample.txt');
function isPrime(n){
  if(n<2) return false;
  for(let i=2;i<Math.sqrt(n);i++){
    if(n%i===0) return false;
   
  }
  return true;
}
for(let i=2;i<=100;i++){
  if(isPrime(i)){
    writeStream.write(i+"\n");
  }
}
writeStream.end();
writeStream.on('finish',()=>{
  console.log("finish writing");
});
