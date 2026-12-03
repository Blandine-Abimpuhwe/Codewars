//sort odd and leave even numbers in there place

const sortArray=(array) =>{
  
  let oddNumbers = array.filter(num=> num % 2 !== 0)

 oddNumbers.sort((a,b)=> a-b)

  let index = 0;

    return array.map(num => {
        if (num % 2 !== 0) {
            return oddNumbers[index++];
        }
        return num;
    });

}