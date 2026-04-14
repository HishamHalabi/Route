const fs = require("fs")  ; 
const reader  = fs.createReadStream("./data.txt"  ) ; 

reader.on("data" , (chunk)=>{
      console.log(chunk.toString()) ; 
})

//////////////////////////////////////
 const reader2  = fs.createReadStream("./data2.txt"  ) ; 
const writer  =  fs.WriteStream("./data3.txt") ; 
reader2.on("data" , (chunk)=>{
      writer.write(chunk) ;
})

/////////////////////////////
//const writer  =  fs.WriteStream("./data3.txt") ; 
const {createGzip} = require('zlib') ;
const gzib =  createGzip()  ;  
reader.pipe(gzib).pipe(writer) ;
/////////////////////////////////////