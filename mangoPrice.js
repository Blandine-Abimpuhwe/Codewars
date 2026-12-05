//Find the price of mangoes, but the third mango is free!
const mango=(q, p)=>{
  let freeMangoes = Math.floor(q / 3);

  let paidMangoes = q - freeMangoes;

  return paidMangoes * p;
}

//q: quantity of mangoes, p: price per mango