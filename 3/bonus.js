/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
          let freq= new Map() ; 
          let len =  nums.length  ; 
          for  (let el  of nums)  {
                     if (!freq[el]) freq[el] = 0 ; 
                     freq[el] ++ ; 
                    
                     if(freq[el]  > len  / 2) return el   ; 
          }
};