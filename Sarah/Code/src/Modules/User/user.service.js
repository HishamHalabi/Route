import { UserR } from "../../DB/Models/User/user.repository.js";
import fs from "fs"

export async function CheckU(filter) {
    return await  UserR.FindOne(filter) ; 
}

export async  function createU(data) { 
    return await UserR.Create(data) ; 
}

export async function updateU(filter , data  , options = {}) {
    return await  UserR.Update(filter,  data , options) ; 
}

export async  function deleteU(filter) { 
    return await UserR.Delete(filter)  ; 
}

export async  function getALL(filter) { 
    return await UserR.FindALl(filter)  ; 
}

export async  function uploadPicture  (user    ,  file){ 
   const Up_user   = await UserR.Update({_id  :  user._id }  ,  {profilePic  : file.path}) ; 
   if (user.profilePic)  { 
        fs.unlinkSync(user.profilePic) ; 
   }
   
   return Up_user  ; 
}