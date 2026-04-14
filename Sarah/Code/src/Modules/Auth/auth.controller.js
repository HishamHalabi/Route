import  express, { json } from "express" 
import { CheckU, createU } from "../User/user.service.js";
import { Conflict, hash , compare, encrypt, decrypt, generateTokens, DecodeToken, generateAccessToken } from "../../Common/index.js";
import { BadRequrest, NotFound } from "../../Common/utils/error.utils.js";
import { messages } from "../../Common/constants/messages.js";
import { validate } from "../../Mildewares/validation.mildeware.js";
import { loginShcema, SignUpShcema } from "../../Common/constants/schemas.js";
import { logout, logoutAll, sendOtp, signIn, signUp, signWithGoogle, veryifyOtp } from "./auth.service.js";
import { authenticate } from "../../Mildewares/authentication.mildeware.js";
const authRouter =  express.Router() ; 

authRouter.post('/signUp'  ,validate(SignUpShcema) ,   async (req,res,next)=>{
     const ret =  await signUp(req.body) ;
     return res.status(201).json({Message  : "user crearted"  , success :  true , ret}) ;   
}) ; 

authRouter.get('/signin' , validate(loginShcema) ,  async  (req, res, next)=> { 
        const data = await signIn(req.body) ; 
        return res.status(200).json({success  :true ,data});
}) ; 

authRouter.get('/refresh-token' ,  async  (req, res, next)=> { 
        const payload = DecodeToken(req.headers.refreshtoken);         
        if (!payload)  {
             throw new Conflict("no token") ; 
        }

       const user =await   CheckU({_id :  payload.sub}) ; 
        if (!user) { 
            throw  new NotFound(messages.NotExist) ; 
        }
        const accessToken  = generateAccessToken(payload) ; 
        const refreshToken =  req.headers.refreshtoken ; 
        return res.status(200).json({success  :true , data   : {accessToken ,  refreshToken}});
 
}) ; 

authRouter.patch('/verifyEmail'  , async (req,res,next)=> { 
     const ret =   await   veryifyOtp (req.body.email , req.body.otp) ; 
     if (!ret)   { 
          throw new BadRequrest("invalid code") ; 
     }
     return res.status(200).json({Message  : "verfied successFully"   , sucess  : true})  ;
});


authRouter.post('/resendCode'  , async (req,res,next)=> { 
     const ret =   await   sendOtp(req.body.email) ; 
     return res.status(200).json({Message  : "send successFully"   , sucess  : true})  ;
}) ; 

authRouter.patch('/logoutAll' , authenticate() ,  async (req,res,next)=>{
          await logoutAll(req.user ) ;
          return res.status(200).json({Message  :  "success"  , success  : true})  ;    
}) ; 

authRouter.post('/signWithGoogle' ,  async( req,res,next)=>{
     return res.status(201).json({Message : "sucess"}) ; 
}) ; 

authRouter.post('/logout' , authenticate() ,  async (req,res,next)=>{
          await logout(req.payload , req.user) ;
          return res.status(200).json({Message  :  "success"  , success  : true})  ;    
}) ; 

authRouter.post('/singWithGoogle' , async (req,res,next)=>{
        const ret  = await signWithGoogle(req.headers.idtoken) ; 
        return res.status(200).json({Message : "success"  ,  data  : ret}) ; 
}); 

export {authRouter}
