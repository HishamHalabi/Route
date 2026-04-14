import  express, { json } from "express" 
import { CheckU, createU, updateU } from "../User/user.service.js";
import { Conflict, hash , compare, encrypt, decrypt, generateTokens, DecodeToken, generateAccessToken } from "../../Common/index.js";
import { BadRequrest, NotFound } from "../../Common/utils/error.utils.js";
import { messages } from "../../Common/constants/messages.js";
import { otpR } from "../../DB/Models/OTP/otp.repository.js";
import { UserR } from "../../DB/Models/User/user.repository.js";
import { SendEMail } from "../../Common/utils/nodemailer.utils..js";
import { tokenR } from "../../DB/Models/Token/token.repository.js";
import { verifyIdToken } from "../../Common/utils/googleAuth.utils.js";


export async function sendOtp (email) { 
    //check otp
    const exist =  await otpR.FindOne({email}) ; 
    console.log(exist) ; 
    if (exist)  { 
           throw new BadRequrest("already have otp") ; 
    }

    //create otp
    const  mn =  1E8   ,  mx =   1E9 - 1  ;
    const otp = mn  +  Math.floor((mx -  mn)   *  Math.random()); 
    const exp = Date.now +   3   *  60   *  1000 ; 
    const res = await otpR.Create({email , otp ,  exp}); 
    await SendEMail(email  , "Email verification" ,  `<p>your code is ${otp} </p>`)
    return true ; 
}

export async function veryifyOtp (email  , otp)  { 
      
      const exist =  await otpR.FindOne({email}) ; 
      if (!exist)  { 
           return new notFound("not valid email") ; 
      }

      console.log(otp ,  exist.otp)
      if (exist.otp != otp)   { 
             exist.opt +=1 ;
             await exist.save() ; 
             if (exist.attempts >  5)  { 
                await otpR.Delete({email}) ; 
             }
             return false;
      }

      const user=  CheckU({email}) ; 
      if (!user)  { 
           return new notFound("user dont't exist anymore") ; 
      }

      //verify user and delte otp
      await UserR.Update({email}  , {verfied  : true}) ; 
      await otpR.Delete({email}) ; 
      return true ; 
}

export async function   signUp(body) {
     const user=  await CheckU({email  :body.email}) ;
     if (user)  { 
          throw new Conflict('User already exists')  ; 
     }
     body.password = await hash(body.password) ; 
     body.phoneNumber =  encrypt(body.phoneNumber) ; 
     const ret = await  createU(body) ;
     await sendOtp(body.email) ; 
     return ret; 
}


export async function   signIn(body)   { 
        
       const user =await   CheckU({$and :  [{email :  body.email} ,  {email :  {$exists : true}} ,  {email  : {$ne : null}} , {verfied   : true}] } ) ; 
       
       if (!user) { 
            throw  new NotFound(messages.NotExist) ; 
        }

        if (user.provider == "google")  { 
             throw new BadRequrest("this account should sign only using google")  ;
        }
       
        let eq = await compare(body.password  , user.password) ;  
        if (!eq)  { 
             throw new Conflict("invalid credentials") ; 
        }
        let {_id , role} =   user ;
        return generateTokens({sub  : _id , role}) ;   
}

export async function logout (payload , user){ 
     console.log(payload)
     return await tokenR.Create({
          token  : payload.jti , 
          userId  :  user._id ,  
          expiresAt  : payload.exp  
     });
}

export async function logoutAll(user) {
     return  await updateU({_id :  user._id}  ,  {credentialUpdatedAt  :  Date.now()});
}

export async  function signWithGoogle(Idtoken)  { 

     const payload  =  await verifyIdToken(Idtoken) ; 
     console.log(payload)
     if (!payload) {
            throw new BadRequrest("user not found in google") ; 
     }

     let  user  =  await CheckU({email :  payload.email}) ; 
     if (!user)  { 
         user =  await createU({email :  payload.email ,verified : payload.email_verified  , name : payload.name  , provider : "google" }) ; 
     }
     
     return await generateTokens({sub  : user._id , role :  user.role})   ;
}