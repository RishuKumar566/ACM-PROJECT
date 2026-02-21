const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const  connectDB  = require('./config/db.js');
const userRouter = require('./routes/userRoute.js');
const resetRouter = require('./routes/resetRouter.js');
const eventRouter = require("./routes/EventRouter.js");



// app config 
const app = express();
// middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

connectDB();

const port =process.env.PORT ||4000;


app.use('/user', userRouter);
app.use("/forget", resetRouter);
app.use("event", eventRouter);

 
app.listen(port, ()=>{
    console.log('Server is running on port ',port || 4000)
})

app.get('/', (req, res) =>{
    res.send('Welcome to the backend server!');
})
