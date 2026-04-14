import jwt from  "jsonwebtoken" 
import crypto from "crypto"
const singature1 = "1234" ;  
const  singature2 = "3421" ; 


export  function generateAccessToken(payload) { 
      delete  payload.exp  ; 
      delete payload.iat ;  
      payload.jti =crypto.randomBytes(10).toString("hex") ; 
      const accessToken    = jwt.sign(payload , singature2, {
              expiresIn  : "30m" , 
            // notBefore : 60 
            
       });
       return  accessToken ; 
}

export  function generateTokens(payload) { 
       delete  payload.exp  ; 
       delete payload.iat ; 
       payload.jti = crypto.randomBytes(10).toString("hex") ;   // random string we use it as id for token to use it instead of lrg str
       const refreshToken    = jwt.sign(payload , singature1 , {
              expiresIn  : "1yr" , 
              notBefore : 60 
       });

        const accessToken    = jwt.sign(payload , singature2 , {
              expiresIn  : "30m" , 
              //notBefore : 60 
       });
       return  {refreshToken ,   accessToken} ;
}


export  function DecodeToken(token  , isAccess =1) { 
     return  jwt.verify(token ,isAccess ?  singature2  : singature1) ; 
}