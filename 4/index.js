

const express  =  require('express') ; 
const path =  require('node:path') ; 
const fs = require("fs") ; 
const app = express() ;


function read (name)  { 
      return new Promise((rs , rj)=>{
                 let data =  "" ; 
                 const reader =  fs.createReadStream(path.resolve(name)) ; 

                 reader.on('data' ,  (chunk)=>{
                    data+=chunk ;      
                 });
                
                 reader.on('end'  ,  ()=>{
                      return rs(JSON.parse(data)) ; 
                 });

      }) ;  
}



//application mildware
app.use(express.json()) ; 

app.get('/users'   ,  (req,res,next)=>{
    res.status(200).json({"Message"  :  "done"   , users :  users}) ; 
}) ; 
app.get('/users/getName'   ,async (req,res,next)=>{
    let name =  req.query.name ; 
    let users = read("users.json") ; 
    let idx = users.findIndex((user)=>user.name == name) ; 
    res.status(200).json({"Message"  :  "done"   ,user :  users[idx]}) ; 
}) ; 

app.get('/users/:id'   , async (req,res,next)=>{
    let id =  req.params.id ; 
    let users = read("users.json") ; 
    let idx = users.findIndex((user)=>user.id == id) ; 
    res.status(200).json({"Message"  :  "done"   ,user :  users[idx]}) ; 
}) ; 

app.get('users/filter' ,async  (req,res,next)=>{
      let ret = [] ; 
       let users = read("users.json") ; 
      for (let user of users) {
               if (user.age >= req.query.Mn)  { 
                    ret.push(user) ; 
               }
      }
      if (ret.length == 0) { 
               res.status(404).json({"msg" :  "no users "} ) ; 
      }else {
                  res.status(200).json({users  : users}) ; 
      }
  })


app.post('/users/:id'      , (req,res , next)=>{ 
      const  id =  req.params.id; 
      let users = read("users.json") ; 
      const idx =  users.findIndex((user)=> {  return user.email == email}) ; 
      
      if (idx == -1){
           users.push(req.body)  ; 
           const writer = fs.writerStream() ; 
           writer.write(json.Stringfy(users)) ; 
           res.json({Message  :  "added suc"})
      }else   { 
            next(new Error("user already found")) ; 
      }  
})


app.patch('/users'      , (req,res , next)=>{ 
      const  {id , name}  =  req.body ;
      const idx =  users.findIndex((ueser)=> {  return users.id == id}) ; 
      
      if (idx == -1){
          next(new Error("user not found")) ;    
      }else   { 
             const writer = fs.writerStream() ; 
             writer.write(json.Stringfy(users)) ; 
             res.json({Message  :  "updated suc"})
      }  
});  

app.delete('/users'      , (req,res , next)=>{ 
      const  id  =  req.body.id ;
      const idx =  users.findIndex((ueser)=> {  return users.id == id}) ; 
      
      if (idx == -1){
          next(new Error("user not found")) ;    
      }else   { 
             users.splice(idx, 1) ;
             const writer = fs.writerStream() ; 
             writer.write(json.Stringfy(users)) ; 
              res.json({Message  :  "deleted suc"})
      }  
})



//err handing mildware
app.use( (err ,  req ,res,next)=>{
      res.json({err   , msg :  err.message  ,  stack   : err.stack}) ; 
})
 
app.listen(3000 , (req,  res, next)=>{
      console.log('server is running at port 3000') ; 
}) ;  