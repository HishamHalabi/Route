import bcrypt from "bcryptjs" 

async function  hash(data) {
    return await bcrypt.hash(data ,  5) ; 
}

async function  compare(data ,  hashed) {
    return await bcrypt.compare(data ,  hashed) ; 
}


export  {hash  , compare};
