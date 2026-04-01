import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/bookStore_DB');
        console.log('Database connection successfully.!!');
    }
    catch(error){
        console.log("Database connection failed.!");
    }
}

export default connectDB;