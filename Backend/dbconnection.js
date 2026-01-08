import mongoose from "mongoose";
export const dbconnection=()=>{
    mongoose.connect(process.env.Mongo_URI,{
        dbName:"restaurantdb",
    }).then(()=>{
        console.log("Connected to database successfully!");
    }).catch(err=>{
        console.log(`Some error occurred while connecting to database! ${err}`);
    });
};