import { DBReposiotry } from "../../db.repository.js";
import { Token } from "./token.model.js";

class tokenRepository extends DBReposiotry  {
    constructor (model) {
         super(model)
    }
}

export const tokenR = new tokenRepository(Token) ; 