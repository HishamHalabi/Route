import crypto from "crypto" 

const algo = "aes-256-cbc" ; 
const key =  '12345678123456781234567812345678' //crypto.randomBytes(32)  ;          
const iv  =  "1234567812345678" // crypto.randomBytes(16) ; 


//these actions are sync
export function encrypt(text) {
    console.log(text) ; 
    const cipher = crypto.createCipheriv(algo, key, iv);
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");
    return encrypted;
}

export function decrypt(encrypted) {
    console.log(encrypted);
    const decipher = crypto.createDecipheriv(algo, key, iv);
    let decrypted = decipher.update(encrypted, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
}

