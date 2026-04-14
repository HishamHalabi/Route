let x = "123" ; 
console.log( (Number) (x)  + 7) ;   ; 
///////////////////////////////////////////////////
let c  = 0 ; 
if (c) {
      console.log("valid") ; 
}else console.log("invalid") ; 
////////////////////////////////////////////
for (let i = 1 ; i < 10 ;  ++i) {
         if (i%2) continue ; 
         console.log(i) ; 
 }

 ///////////////////////////////////////
 let arr =  [1 , 2,3,4,5] ; 
 let res =  arr.filter((value)=>{return value%2==0}) ; 
 console.log(arr) ; 
 ///////////////////////////////////////////////
 let num = 2 ,day = "invalid day" ; 

 switch (num){
    case 1:
       day =  "Saturday";
       break; 
    case 2: 
       day = "sunday"
       break ; 
    case 3  : 
        day = "monday"
        break ; 

    case 4:
       day =  "Tuesday";
       break; 
    case 5: 
       day = "Wednesday"
       break ; 
    case 6  : 
        day = "Thursday"
        break ; 
    case 7 : 
       day = "friday";
       break ; 

 } ; 
 console.log(day) ; 
 //////////////////////////////////////////
 let a = [1, 2, 3],b  =  [4, 5, 6]
 let ress  = [...a  ,...b] ; 
 console.log(ress) ; 
 ////////////////////////////////////////////////

 let arrOfS = ["a", "ab", "abc"] ; 
let ret = arrOfS.map((value)=>{
     return value.length; 
}) ;
console.log(ret) ; 

//////////////////////////////
let n =  15; 
if (n%3== 0 && n%5==0)  {
       console.log("divisble by both")  ; 
}else if (n%3  &&n%5)  {
        console.log("not divisble by both") ;
}else if (n%3==0) { 
      console.log("divisble by only 3") ; 
}else{  
     console.log("divisble by only 5") ; 
}
/////////////////////////////////////////////
let sq = (x)=>x*x ; 
console.log(sq(5)) ; 
////////////////////////////////
const person ={name: 'John', age: 25}  ; 
const {name    ,age}    = person ; 
console.log(name  ,  "is the name  ..." ,   age  , "  is the age")
///////////////////////////////////////
function  sum(...values){
  let s = 0 ; 
  for  (let i  = 0  ;  i <values.length  ;  ++i)s+=values[i] ; 
  return s;
}
console.log(sum(1,2,3,4,5));

//////////////////////////////////////////////
let work = async function(){
        return new Promise((rs ,rj)=> {
              setTimeout( ()=>{
                    return rs("success") ; 
              } ,3000)   
        }) ; 
}

console.log(await work()) ;
////////////////////////////////////

function  max(arr){
            if (arr.length == 0)return 0  ;  
            let mx = arr[0] ; 
            for (const el of arr)  {
                if (el  > mx) mx =el  ; 
            }
            return mx;  
}
console.log(max(arr)) ; 
///////////////////////////////////////////////
function  getKeys(obj){
         let keys  = Object.keys(obj) ; 
         return keys ; 
}
console.log(getKeys({name : "John", age: 30}));
////////////////////////////////////////////////
let str  = "The quick brown fox"
let cr =  str.split(' ') ; 
console.log(cr) ; 
