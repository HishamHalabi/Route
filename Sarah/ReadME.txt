The code shows

Mongoose
Encryption , decryption , hashing 
tokens
joi valitation

//////////////////////////////
how to store file
 1.base64 string   "data:base64:blablabla"
 2.store on my server  (in folder uploads) , store it's url in DB
 3.same but in remote server  (cloud)


how get it  , make it ready fr store?  
   we take data from  body  (form data not raw ) >>  express.json() dont only parse raw so we need some mildware (u can use busboy module  , implemented on top of busboy)   
   now after collecting data ,parsing it 

   we take store it on hard disk or ram and then save link in DB

   multer >>  
      as a topic it's shared btw df techs
      here it's module that provides mildeware to parse form data  and upload the files to ram or hard disk/ram

      read the Code 


