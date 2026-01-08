const Child=require('../model/children');
exports.addChildren = async()=>{
  await Child.insertMany([
    {name:"Amit", age:21 , course:"BTech"},
    {name:"Neha",age:20, course:"MCA"},
    {name:"Rahil",age:20,course:"BSc"},
    {name:"Pria",age:19,course:"MBA"}
  ]);
  console.log("5 document inserted!");
};

exports.StudentsSort= async()=>{
const sortedUsers = await Child.find().sort({age:1});
console.log("Sorted Students");
console.log(sortedUsers);
}

exports.getStudents=async ()=>{
  const user = await Child.find();
  console.log("Sorted Documnt:");
  console.log(user);
}


