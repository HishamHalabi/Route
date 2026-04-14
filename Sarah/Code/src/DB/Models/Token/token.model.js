import mongoose, { SchemaTypes }  from "mongoose";
const tokenSchema =  new mongoose.Schema({
         token  :  { 
              type : String  ,  
              required   : true
         }  , 
         userId:{
              type :  SchemaTypes.ObjectId,
              ref :  "User"  , 
              required  :true
         },
         expiresAt  : {
               type : Date  , 
               index :{
                      expires  : 0   
               }
         }
}) ; 

export const Token =   new mongoose.model("Token"  ,  tokenSchema) ; 