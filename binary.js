//Evil or Odious
const evil=(n)=> {
  const binary= n.toString(2)
  
let count=0
for(const el of binary){
  if (el === '1'){
    count ++;
  }
}
  if(count % 2 === 0){
    return "It's Evil!"
  }
    return "It's Odious!";
}