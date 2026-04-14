import mongoose  from "mongoose";

const otpSchema =  new mongoose.Schema({
      email  : {
        type : String , 
        required : true  
      },  
      otp  : {
          type : String   , 
          required : true 
      } , 
      expiresAt:{   //TTL  >> time to live at DB (DB check each 1minute and delete expired ones) 
           type : Date , 
           index  : {expires  :  0 }
      },attempts   : {
            type : Number , 
            default  :  0 
      }
}) ;

export  const OTP =  mongoose.model("OTP" ,  otpSchema)  ; 