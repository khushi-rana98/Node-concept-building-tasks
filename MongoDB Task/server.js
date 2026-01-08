const express=require('express');
const connectDB=require('./config/db');

const useController=require('./controller/userController');

const app=express();

app.use(express.urlencoded({extended:true}));

connectDB();

app.get('/',useController.getRegisterPage);
app.post('/register', useController.registerUser);

app.listen(4000,()=>
console.log("Server running on localhost:4000"));