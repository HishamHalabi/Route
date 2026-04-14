/*
   We faced promise 
        summary we use promise to return 2 types of values one by resolve()  , reject()

   using await for async function to avoid bad things  , but should add async to it's first parent func
   thus untill better understand


*/

const fs =  require('fs') ; 
const path =  require('node:path') ; 
const http  =  require('http')  ; 
const { json } = require('node:stream/consumers');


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


const server   =  http.createServer(
    async (req ,  res, next)=>{ 
       const {method , url}   =  req; 
       res.writeHead(200 ,  {'Content-type'  : 'application/json'});

       if (method == 'GET'  && url == '/users')  { 
                 let data = await read('users.json') ;  
                 res.write(JSON.stringify(data)) ;
                 res.end() ; 

       }if (method == 'GET'  && url == "/users/:id") {
                let data = await read('users.json') ; 
                let ID =  req.params.id ; 
                let idx = users.findIndex((user)=>{return user.id== ID}); 

               if (idx==-1)  { 
                            
                                    res.write(JSON.stringify({Message  : 'user doesnt exist'})) ; 
                                    res.end()  ; 
              }else   { 
                                    res.write(JSON.stringify(user));
                                    res.end()  ;
              }

       }
       else if (method == 'POST' && url  == '/users')  {  
                let data = "" ; 
                req.on('data'  ,  (chunk)=>{
                       data+= chunk ; 
                }) ; 

                req.on('end'  , async ()=>{
                       let users  =  await read('users.json') ;  
                      
               
                       let pdata = JSON.parse(data)  ;
                       let idx = users.findIndex((user)=>{return user.id == pdata.id})  ; 

                        if (idx==-1)  { 
                                    users.push(pdata) ; 
                                    const writer = fs.createWriteStream('users.json') ; 
                                    writer.write(JSON.stringify(users)) ;
                                    writer.end() ; 

                                    res.write(JSON.stringify({Message  : 'done'})) ; 
                                    res.end()  ; 
                        }else   { 
                                    res.write(JSON.stringify({MEssage :  'Already exist'}))  ;
                                    res.end()  ;
                        }
                       
                })
       }else if (method == 'PATCH'  &&  url == '/users')  { 
                let data = "" ; 
                req.on('data' ,   (chunk)=>{
                         data+= chunk  ; 
                })


                req.on('end' , async ()=>{
                         data =  JSON.parse(data) ; 

                         let users =  await  read("users.json") ;

                         reader.on('end' ,  ()=>{
                            
                                let idx =  users.findIndex((user)=>{return user.id ==  data.id}) ; 
                                if (idx==-1)  { 
                                       res.write(JSON.stringify({Message :   'User do not exist'})) ; 
                                       res.end()  ; 
                                }else  {
                                       users[idx].name = data.name ; 
                                       
                                       const writer  = fs.createWriteStream('users.json') ; 
                                       writer.write(JSON.stringify(users))  ;
                                   //    writer.end() ; 
                                       res.write(JSON.stringify({Message  :  'updated'})) ; 
                                       res.end() ; 
                                }
                         })
                         
                })
       }else if (method == 'DELETE'  && url =='/users')  {  
                let data = "" ; 
                req.on('data' ,   (chunk)=>{
                         data+= chunk  ; 
                })

                  req.on('end' , async  ()=>{
                         data =  JSON.parse(data) ; 

                         let users = await read("users.json") ; 

                         reader.on('end' ,  ()=>{
                               
                                
                                let idx =  users.findIndex((user)=>{return user.id ==  data.id}) ; 
                                if (idx==-1)  { 
                                       res.write(JSON.stringify({Message :   'User do not exist'})) ; 
                                       res.end()  ; 
                                }else  {
                                       users.splice(idx , 1) ; 

                                          const writer  = fs.createWriteStream('users.json') ; 
                                       writer.write(JSON.stringify(users))  ;
                                   //    writer.end() ; 
                                       
                                       res.write(JSON.stringify({Message  :  'Deleted'})) ; 
                                       res.end() ; 
                                }
                         })
                         
                })
       }
        

     }
);


server.listen(3000 , ()=> { 
     console.log('server is running at port 3000') ; 
})