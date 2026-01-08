const connectDB  = require('./config/db');
const {addChildren,StudentsSort,getStudents} = require('./controller/controller');
const mongoose =require('mongoose');
async function App(){
await connectDB();
await addChildren();
await StudentsSort();
await getStudents();
mongoose.connection.close();
}
App();
