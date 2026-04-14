import multer   from "multer" 
import fs from "fs" ; 

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log(file)  ;
    if (!fs.existsSync(`./Uploads/${req.user._id}`)){
        fs.mkdirSync(`./Uploads/${req.user._id}`) ;
    }
    cb(null, `Uploads/${req.user._id}`);
  },
  filename: function (req, file, cb) {
    const uniquePrefix= Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniquePrefix  + '_' +    file.originalname)
  }
})


export const fileUpload  =  (allowed   = ["image/jpeg" , "image/png"])=>{
    return  multer({
          storage , 
          limits  : {
           fileSize : 5000000 
          }
         ,fileFilter  :  (req,file , cb)=>{      
                 if(!allowed.includes(file.mimetype))  { 
                     cb(null  , false) ;    
                 }
                 cb(null , true) ;      
         }}) ; 
}

