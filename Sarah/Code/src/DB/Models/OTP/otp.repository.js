import { DBReposiotry } from "../../db.repository.js"
import { OTP } from "./otp.model.js";
class otpRepository  extends  DBReposiotry  { 
      constructor (model)  { 
              super(model) ; 
      }
}

export const otpR = new otpRepository(OTP); 