import  express from "express" 
import { Conflict, DecodeToken, decrypt } from "../../Common/index.js";
import { decode } from "jsonwebtoken";
import { CheckU, uploadPicture } from "./user.service.js";
import { authenticate } from "../../Mildewares/authentication.mildeware.js";
import { fileUpload } from "../../Common/utils/multer.utils.js";
import { validate } from "../../Mildewares/validation.mildeware.js";
import { fileValidation } from "../../Mildewares/file-validation.js";
import { profile } from "../../Common/constants/allowedFIles.js";
const userRouter =  express.Router() ; 

userRouter.get('/profile'  ,authenticate(),  async  (req,res  , next)=>{
      const user = req.user   ; 
      user.password = undefined ; 
      user.phoneNumber =  decrypt( user.phoneNumber) ; 
      return res.status(200).json({success : true , data : user}) ;       
})  ; 

userRouter.patch('/profile/upload-picture'  ,
      authenticate(),  
      fileUpload(profile).single("img") , fileValidation(profile),  
      
     async  (req,res,next)=>{
         const user   =await  uploadPicture(req.user , req.file)
         return res.status(200).json({Message  :  "success" , user}) ; 
});
export  {userRouter}


