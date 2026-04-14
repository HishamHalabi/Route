/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let freq = [] ;
    for (let el of  arr)  { 
               freq[el]  = 1; 
    }
    
    for  (let i = 1 ;   ; ++i) {
            if (!freq[i]) {
                      k  --  ;     
            }
             if (k == 0)return i  ; 
    }
};