
//7kyu: LowerCase strings in an array
const arrayLowerCase=(arr)=> {
return arr.map(el => typeof el==="string"? el.toLowerCase(): el)
}