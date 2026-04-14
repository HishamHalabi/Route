const path = require("path") ; 
const fs = require("fs") ;
const event   =   require ("events") ; 
const { emit } = require("process");
const  emmitter  = new event() ; 
const os = require("os") ; 


console.log(__filename  , __dirname)  ;
/////////////////////////////////////////////
function  fName(pth){
        return path.basename(pth) ; 
}
console.log(fName(`/user/files/report.pdf`))
/////////////////////////////////////
function three(pth) {
           return path.format(pth)
}
console.log(three({ dir: "/folder", name: "app", ext: ".js"}))
////////////////////////////////////
function four(pth) {
           return path.extname(pth)
}
console.log(four(`/docs/readme.md"`));
////////////////////////////////////////
function five(pth) {
           return {name  : path.parse.name ,  ext : path.extname(pth)}
}
console.log(five(`/docs/readme.md"`));
//////////////////////////////////////////
function six(pth) {
           return path.isAbsolute(pth)
}
console.log(four(`/docs/readme.md"`));
//////////////////////////////////////////////
function seven(...comps) {
           let cr = "" ; 
           for (const part of comps) cr= path.join(cr ,   part) ; 
           return cr;
}
console.log(seven("one"   , "two" , "three"));
////////////////////////////////////////////////////
function eight(pth) {
           return path.resolve(pth)
}
console.log(eight(`./index.js`));
////////////////////////////////////////////
function nine(one , two) {
           return path.join(one , two) ; 
}
console.log(nine(`Example: /folder1`, `folder2/file.txt`));
//////////////////////////////////////////////////////

function ten(pth) {
    fs.unlinkSync(pth) ; 
}
ten("./data.txt") ; 
//////////////////////////////////////////
function eleven() {
         fs.mkdir("./home" , (err)=>{
            if (err)console.log(err) ; 
            else  console.log("success")
         }) ; 
}
/////////////////////////////////////
emmitter.on("start" ,  ()=>{
    console.log("Welcome event triggered!");
})
emmitter.emit("start") ; 
//////////////////////////////////
emmitter.on("login" ,  (name)=>{
           console.log("User logged in:" , name) ; 
})
emmitter.emit("login" , "ahmed")  ; 
/////////////////////////
const data   = fs.readFileSync("data2.txt" ).toString() ; 
console.log(data)  
;
//////////////////////////////
fs.writeFile("data2.txt"  , "hi",   (err )=>{
        if (err)  { 
              console.log("error writing file")
        }else   {
              console.log("success writing")
        }
})
//////////////////////////////////////////////////////
let dir = "./notes.txt" ; 
console.log(fs.existsSync(dir)) ; 
/////////////////////////////////////

console.log(os.platform , os.arch) ; 