import { DBReposiotry } from "../../db.repository.js";
import { User } from "./user.model.js";

class UserRepository  extends DBReposiotry {
    constructor(model) {
       super(model) ; 
    }
}

export const UserR  =  new UserRepository(User) ; 