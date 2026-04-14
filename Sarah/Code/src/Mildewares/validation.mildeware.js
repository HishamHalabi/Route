import joi from "joi"
import { BadRequrest } from "../Common/utils/error.utils.js";
export function validate(Schema) {
    
    return (req,res,next)=>{ 
        const result =   Schema.validate(req.body)  ; 
        if (result.error)  { 
            const errorMessages =  result.error.details.map((err)=>{
                    return {message : err.message , path  :err.path} ; 
             })
             throw new BadRequrest('validattion err'  , errorMessages) ;  
        }
        next()    ; 
    }
}