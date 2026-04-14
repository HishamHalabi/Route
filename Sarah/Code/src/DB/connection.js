import { MongoNetworkError } from "mongodb";
import mongoose from "mongoose";

export function  conntectToDB()  { 
    mongoose.connect("mongodb://localhost:27017/GO").then(()=>{
            console.log("successfully connected To DB") ; 
    }).catch((err)=>{
            console.log("error connecting to DB "  , err) ; 
    }) ;  
};

