const connectDB = require('./config/db');
const {addStudents,sortStudent,getAllStudent} =require('./controller/controller');
const mongoose = require('mongoose');
async function app(){
await connectDB();
await addStudents();
await sortStudent();
await getAllStudent();
mongoose.connection.close();
}
app();