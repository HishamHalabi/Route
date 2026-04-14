import Joi from "joi"

export const SignUpShcema = Joi.object({
    name : Joi.string()
        .alphanum()
        .min(3)
        .max(30)
        .required(),
    email: Joi.string()
        .email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } }), 
    password: Joi.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')),
    repeat_password: Joi.ref('password'),
    phoneNumber  : Joi.string().required() 
}).required(); 

export const loginShcema = Joi.object({
     email: Joi.string()
        .email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } }), 
    password: Joi.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')),
}).required(); 