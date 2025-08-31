const express=require('express');
const userRouter=require('./routes/userRoute');
require('dotenv').config();
const connectDB=require('./db');

const app=express();

app.use(express.json());

connectDB();

app.use('/api',userRouter);

const port=process.env.PORT||3000;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}...`);
    
})