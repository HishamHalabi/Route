import  {Schema ,  model} from "mongoose";
import { SY_GENDER } from "../../../Common/constants/stsytem.gender.js";
import { SY_ROLES } from "../../../Common/constants/system.roles.js";



const userSchema =  new Schema({
      name :  {
        type : String , 
        required : true  
      } ,  
      email  : {
         type : String ,  
         minLength : 5 , 
         maxLength :  30  , 
         required : true , 
         unique : true  
      },
      phoneNumber : {
           type :String  ,  
           required  :  function (){
                   return  this.email  ? false : true 
            }
      } , 
      provider : { 
          type :  String , 
          enum : ["google"  , "system"]   , 
          default :  "system"
      } , 
      password :  {
             type   : String,
             required :function () { 
                   //console.log(provider);
                   return this.provider  == "system" ?  1 :  0 ;  // u must forbid google users from login without login with google
             }  
      } , 
      role : { 
           type : String , 
           enum : [ 0 , 1, 2]  , 
           default  :SY_ROLES.user
      } , 
      gender :  {
           type  : "String" , 
           enum  : [0  ,1] ,
           default  :SY_GENDER.male 
      } ,  
      profilePic : String , 
      verfied  :  { 
           type : Boolean   , 
           default  : false 
      },credentialUpdatedAt:{
          type :  Date  , 
          default   : Date.now() 
      }
} ,{}) ; 

export const User = new model("User" ,  userSchema) ; 
