import { messages } from "../constants/messages.js";

export class Conflict extends Error {
        constructor  (message) { 
             super(message  , {cause : 409}) ;  
        }
};


export class NotFound extends Error {
        constructor  (message) { 
             super(message  , {cause : 404}) ;  
        }
};

export class NotAuthorized extends Error {
        constructor  (message) { 
             super(message  , {cause : 401}) ;  
        }
};

export class BadRequrest extends Error {
        constructor  (message ,  details) { 
              
             super(message  , {cause : 400}) ;  
             this.details  = details; 
        }
};