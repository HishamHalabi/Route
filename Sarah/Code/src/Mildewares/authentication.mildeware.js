import { DecodeToken } from "../Common/index.js"
import { NotAuthorized } from "../Common/utils/error.utils.js";
import { tokenR } from "../DB/Models/Token/token.repository.js";
import { CheckU } from "../Modules/User/user.service.js";

export function  authenticate() {
     return  async (req ,res,next)=>{
           const data =  DecodeToken(req.headers.accesstoken) ; 
           if (!data)  { 
              throw new  NotAuthorized("invalid token") ;
           }
           const user = await CheckU({_id :  data.sub}) ; 
           if (!user)  { 
                throw new NotAuthorized("no such user ") ;
           }
          
           if (Math.floor(user.credentialUpdatedAt /  1000)    >data.iat)  {
                 throw new  NotAuthorized("Credentials updated before or deleted") ;
           }
           const Token = await tokenR.FindOne({token :  data.jti}) ; 
           if (Token) { 
                   throw new  NotAuthorized("Credentials updated before or deleted") ;
           }
           req.user = user ; 
           req.payload =  data ; 
           next() ; 
     }
}  ; 