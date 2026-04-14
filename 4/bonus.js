/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    let mn = strs[0].length; 
    //GeT minimum length of all strings to avoid out of bounds
    for (let str of strs) {
           if (str.length  <  mn) {
             mn  =str.length ; 
           }
    } 



    //if all index 0  are ok , then 1 if all equal continue untill we are finished
    let mx = -1 ; 
    for (let  i  = 0   ; i  < mn ; ++i ){
              for (let  j  =  0 ; j   < strs.length ;  ++j){
                        if (strs[j][i] != strs[0][i]){
                               return strs[0].substring( 0 , i) ; 
                        }
              }
              mx = i ; 
    }
    return strs[0].substring(0 , mx+1) ; 
};