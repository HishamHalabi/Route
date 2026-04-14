import { User } from "./Models/User/user.model.js";

export class DBReposiotry {
    model;
    constructor(model) {
        this.model = model ; 
    }

    async Create (data){
         return await this.model.create(data) ; 
    }

    async Update (filter , data , options ){
     //    console.log(User) ; 
         return await  this.model.findOneAndUpdate(filter , data , options) ; 
    }

    async Delete (filter ){
         return await  this.model.findOneAndDelete(filter) ; 
    }

    async FindOne(filter)  { 
           return await  this.model.findOne(filter) ; 
    }
    async FindALl(filter)  { 
           return await  this.model.find(filter) ; 
    }
}