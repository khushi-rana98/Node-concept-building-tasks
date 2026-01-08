const student = require('../models/student');
exports.addStudents = async()=>{
  await student.insertMany([
     { StudentID: 101, Name: "Amit", Subject: "Math", Branch: "CSE", Marks: 85 },
    { StudentID: 102, Name: "Neha", Subject: "Physics", Branch: "ECE", Marks: 92 },
    { StudentID: 103, Name: "Rahil", Subject: "Chemistry", Branch: "ME", Marks: 78 },
    { StudentID: 104, Name: "Pria", Subject: "Biology", Branch: "CSE", Marks: 88 },
    { StudentID: 105, Name: "Sahil", Subject: "Math", Branch: "ECE", Marks: 95 }
  ]);
  console.log("Students inserted successfully!");
};

exports.sortStudent=async()=>{
  const sortedStudent = await student.find().sort({Marks:1});
  console.log("Sorted student by marks(Ascending): ");
  console.log(sortedStudent);
};

exports.getAllStudent =async()=>{
  const students = await student.find();
  console.log("All student");
  console.log(students);
}
