const mongoose = require('mongoose');

const connectDB = async () =>{
    try{
        // await mongoose.connect(process.env.MONGOSE_URL);
        await mongoose.connect("mongodb+srv://rishu_gupta_566:%40rishu9835@cluster0.nvxjmzi.mongodb.net/ACM");
        console.log('MongoDB connected successfully');
    }catch(err){
        console.error('MongoDB connection error:', err);
        process.exit(1); // Exit process with failure
    }
}

module.exports = connectDB;