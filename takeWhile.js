/*example
sequence : [2,4,6,8,1,2,5,4,3,2]
predicate: is an even number
result   : [2,4,6,8]
*/
const takeWhile= (arr, pred) =>{
  const result = [];

  for (const num of arr) {
    if (!pred(num)) {
      break;
    }

    result.push(num);
  }

  return result;
};