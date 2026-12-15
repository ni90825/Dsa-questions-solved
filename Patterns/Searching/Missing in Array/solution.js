/**
 * @param {number[]} arr
 * @returns {number}
 */

class Solution {
    missingNum(arr) {
     let total_sum=((arr.length + 1) * (arr.length + 2))/2;
     let sum=0;
     
     for(let i=0;i<arr.length;i++){
         sum+=arr[i];
     }
       
       return  total_sum-sum;
    }
}