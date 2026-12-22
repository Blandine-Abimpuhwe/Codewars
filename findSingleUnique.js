/* Find the unique number in an array where every other number appears twice */
const findUniq=(arr)=> {
  
let uniqueNumber= arr.find(el => arr.indexOf(el)=== arr.lastIndexOf(el))

 return uniqueNumber 
}
