import express from "express"
import { conntectToDB } from "./DB/connection.js";
import { authRouter } from "./Modules/Auth/auth.controller.js";
import { userRouter } from "./Modules/User/user.controller.js";
const app = express()  ; 

import cors from "cors"
app.use(cors("http://localhost:8081/")) ;
conntectToDB() ;
app.use('/uploads' , express.static("Uploads"));

app.use(express.json()) ; 

app.use('/auth' , authRouter) ; 
app.use('/users' , userRouter) ; 

app.use((err , req,res,next)=>{
       res.status(err.cause || 500).json({Message  :  err.message ,  details  : err.details , err : err.stack  }) ;  
})

app.listen(3000 ,  ()=>{
       console.log("server is running at port 3000") ; 
})