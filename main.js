// first kata: checking if number is even or odd
function evenOrOdd(number) {
  if (number % 2 === 0){
    return 'Even';
  }else {
    return 'Odd';
}
}
//example
let number = 7;
console.log(evenOrOdd(number));

//second kata: removing duplicates
function distinct(a) {
     let b =[];
     let c = new Set();
     for ( const item of a){
       if (!c.has(item)){
         c.add(item);
         b.push(item);
       }
     }
  return b;
}
//example
let a = [12,3,4,1,1,1,2,3,3]
console.log(distinct(a))

//Third kata
function isVow(a){
  const b= { 97: 'a', 101: 'e', 105: 'i', 111: 'o', 117: 'u' };
  
  return a.map(num => b[num] || num);

    }

// Kata: Write a function "greet" that returns "hello world!"
function greet(){
  return "hello world!"
}
// Kata:a function that takes an argument and returns the square of it.
function square(m){
  return m**2;
}
//Kata:an array of integers that return a new array with each value doubled.
function maps(x){
 
  return x.map((num) => num*2);
}
//KATA
function isOpposite(s1, s2){
  //coding here...
  if (s1.length === 0 || s2.length === 0 || s1.length !== s2.length) {
    return false;
  }
  for (let i = 0; i < s1.length; i++) {
    if (s1[i].toLowerCase() !== s2[i].toLowerCase()) {
      return false;
    }
    
    if (s1[i] === s2[i]) {
      return false; 
    }
  }
  return true;

}

//KATA
function countPositivesSumNegatives(input) {
   // your code here
  
  if (!input || input.length === 0) {
    return [];
  }
  
  let count = 0; //count of positive numbers
  let sum = 0;// sum of negative numbers

  for (const num of input) {
    if (num > 0) {
      count++; //counts positives
    } else if (num < 0) {
    sum += num; //add negatives
    }
  }
  return [count,sum];
}
// KATA:a function that takes an array of numbers and returns the sum of the numbers. If the array does not contain any numbers then you should return 0.
function sum (numbers) {
  let sum = 0
  for (const num of numbers){
    sum+=num;
   if (numbers.length === 0){
      0;
    }
  }
  return sum;
}
console.log(sum([2,3]))
//KATA: ["h","o","l","a"] ->"h,o,l,a"
function printArray(array){
  //show me the code!
  let arr= array.join(',')
  return arr;
}
//kata:
var Ball = function(ballType) {
  // your code goes here
  
  class Ball {
    constructor(ballType = "regular"){
      this.ballType= ballType;
  }
    }
  return new Ball(ballType)
};
const ball1= new Ball("super")// returns super
const ball2 = new Ball() // returns regular
console.log(ball1.ballType)

//KATA: count the monkeys
function monkeyCount(n) {
const counting= [];
  for (let i=1; i<=n; i++){
    /*if(counting[i].length > 0)*/
    counting.push(i);
  }
  return counting;
}
//Duck Duck Goose
function duckDuckGoose(players, goose) {
  // ...
const positionInArray = (goose-1) % players.length

return players[positionInArray].name;
}
//alternative of duck duck goose
function duckDuckGoose(players, goose) {
  for (var i = 0; i < players.length; i++) {
    if (i === (goose-1) % players.length) {
      return players[i].name;
    }
  }
}
//KATA: Neutralisation
function neutralise(s1, s2) {
  
 let arrS1= s1.split('')
 let arrS2= s2.split('')
 
  for (let i=0; i< arrS1.length; i++){
       if(arrS1[i]=== "+" && arrS2[i]=== "+"){
       arrS1[i]="+";
    }else if(arrS1[i]==="-" && arrS2[i]==="-") {
      arrS1[i]="-";
    }else{
      arrS1[i]= 0;
    }
 
  }
return arrS1.join('');
  }

  //convert number to reversed array of digits
  function digitize(n) {
  
  let arr = n.toString().split('').reverse().map(Number)

  return arr;
}

//KATA: Remove first and last character 
const removeChar= (str)=>{
 return str.slice(1,-1)
};

//KATA: sum the arrays
function arrayPlusArray(arr1, arr2) {
   
let sumarr1 = arr1.reduce((a,b)=> a+b,0)
let sumarr2= arr2.reduce((c,d) => c+d,0)
return sumarr1 + sumarr2;

}// here instead of using reduce two times we can use rest parameter to make two arrays one then use reduce

//KATA: Drink about 
const peopleWithAgeDrink=(age) => age < 14 ? "drink toddy" : age <18? "drink coke":age <21? "drink beer"
:"drink whisky";  


//KATA:can the snail reach the end?x:initial length y:the speed/minute z:snail length increase/minute
const canSnailReachEnd=(x, y, z)=> {
  const timeToReach =  x / (y - z);
  if (y>z && timeToReach <= 525600){
    return true;
  }
  return false;
  
  }
//KATA: summing multiples of 3 or 5
function solution(number){
 let sum = 0;
  if (number < 0){return 0};
  
  for (let n=1; n<number;n++){
if(n % 5 === 0 || n % 3 === 0){
      sum +=n;
    }
  }
  return sum;
}

//7kyu:greet me 
const greet = function(name) {
return "Hello " + name[0].toUpperCase()+ name.toLowerCase().slice(1) +"!"
};
//check if english exist in string
const spEng=(s)=>s.toLowerCase().includes("english")? true:false;

//KATA:find capitals
const capitals = function(word) {
  
  let arr=[]
  for(let i=0; i< word.length; i++){
    if (word[i]=== word[i].toUpperCase()){
      arr.push(i);
    }
  }
return arr;

};

//KATA: alternating case
String.prototype.toAlternatingCase = function () {
  
  let arr= this.split('');
  let string=arr.map((c)=> c===c.toLowerCase()? c.toUpperCase(): c.toLowerCase())
  
  return string.join('')
  };

  //isAN:7kyu
   const isAN= (value)=>{ 
   return (typeof value === "number" && !Number.isNaN(value))|| value instanceof Number;
 };

 //summing two smallest integers
 const sumTwoSmallestNumbers= (num) =>{
  num.sort((a,b)=>a-b);
  return num[0] + num[1];
}

//powering 

const numberToPower=(n, p)=>{
if(p===0)return 1;
  return n*numberToPower(n,p-1);
}


//return only five without using any numbers 
const unusualFive=()=> 'liars'.length
//true for "Yes", false for "No"
const boolToWord= (bool) =>{return bool?'Yes' : 'No';};
//Add extra
 const addExtra =( listOfNumbers )=>{
   return [...listOfNumbers,13]
}
//boolean to string
const booleanToString=(b)=>{
return b? "true":"false";
}

//KATA: sort an array and make it case insesitive
const sorter=(textbooks)=> { 
  return textbooks.sort((a,b)=>a.toLowerCase().localeCompare(b.toLowerCase()));
}
//KATA: THE "if"function
const _if=(bool, func1, func2)=> bool? func1():func2();

//KATA: Grasshopper debug 'say hello'
const sayHello=(name) =>`Hello, ${name}`

//KATA: String basics
const getUsersIds=(str)=>{
  let taskOne= str.replace(/#/g,'')
                  .trim()
                  .split(',')
                  .map(el=> el.trim())
                  .map(el=> el.toLowerCase())
                  .map(el=>el.replace(/^uid/i,''))
                  .map(el => el.trim())
 
  return taskOne;

}

//KATA:OPPPOSITE OF THE NUMBER
const opposite=(n)=> {
if(typeof n === 'number') return n*-1;
}
//KATA: string to upper case
const makeUpperCase=(str) =>{
  return str.toUpperCase()
}

//KATA:ManyLightsabersDoYouOwn
const howManyLightsabersDoYouOwn=(name) =>{
  return name=== 'Zach'? 18:0;
}
//KATA: Multiples of a number
const multiTable=(n) =>{
  let table=[]
for(let i=1; i <=10; i++){
   let multiples=`${i} * ${n} = ${n * i}`
table.push(multiples)
}
 return table.join('\n') 
}
/* This is an alternative way of solving multiples of a number by using map method
const multiTable = n =>
  Array.from({ length: 10 }, (_, i) => `${i + 1} * ${n} = ${(i + 1) * n}`)
       .join('\n');
*/

//KATA: CHECKING IF IT IS PALINDROME
const isPalindrome= x => {
if (x.split('').reverse().join('').toLowerCase()=== x.toLowerCase()){
  return true
} 
  return false;
}


//KATA: Returning the position of the given letter in alphabetic 
const position=l=>{
const al = " abcdefghijklmnopqrstuvwxyz";
  if(al.includes(l))
    return 'Position of alphabet: ' +(al.indexOf(l.toLowerCase()))
}


//KATA: Who ate the cookies?
const cookie= x => {
 let result= (typeof x === 'string')? 'Who ate the last cookie? It was Zach!': (typeof x=== 'number' || Number.isInteger(x))?  'Who ate the last cookie? It was Monica!': 'Who ate the last cookie? It was the dog!'
return result;
 }

 //KATA: OOP
 class Ship {
  constructor(draft, crew) {
    this.draft = draft
    this.crew = crew
  }
  
isWorthIt(){

  let noCrew= this.draft-this.crew * 1.5
  if(noCrew > 20){
      return true; 
  }
 
return false;
}
}
const titanic= new Ship(56,10) 
titanic.isWorthIt()

//KATA: summing without lowest or highest number ignoring their duplicates
const sumArray=array=> {
if (!Array.isArray(array) || array.length <= 1) return 0;
  
  let maxN = Math.max(...array);
  let minN = Math.min(...array);

  let removedMin = false;
  let removedMax = false;

  const filteredArr = array.filter(num => {
    if (num === minN && !removedMin) {
      removedMin = true;
      return false;
    }
    if (num === maxN && !removedMax) {
      removedMax = true;
      return false;
    }
    return true;
  });

  return filteredArr.reduce((a, b) => a + b, 0);
}
//KATA: SWAP VALUES IN ARRAY
const swapValues=(array)=> {
  const temp = array[0];
  array[0] = array[1];
  array[1] = temp;
}

//KATA: DO I GET A BONUS?
const bonusTime=(salary, bonus) =>{
  let prefix='£'
  let fatCat= bonus ? salary*10: salary;
  return `${prefix}${fatCat}`

}

//KATA: Basic function fixer
const addFive=num=> num += 5
//KATA: The wide-mouthed frog
const mouthSize= animal=>animal === ('alligator').toLowerCase()? 'small': 'wide';


// logging the right name
function Warrior(n){
  let name = n;  
  this.name = function(n){
    if( n ) name=n;
    return name;
  }
}
  
Warrior.prototype.toString = function(){
    return "Hi! my name's "+this.name();
}
//adding numbers in a  silly way
const add = (num1, num2) => {
  const a = num1.toString();
  const b = num2.toString();

  const maxLength = Math.max(a.length, b.length);

  const padded1 = a.padStart(maxLength, "0");
  const padded2 = b.padStart(maxLength, "0");

  const result = padded1
    .split("")
    .map((digit, index) => Number(digit) + Number(padded2[index]))
    .join("");

  return Number(result);
};

// Kata: Reverse a sequence
const reverseSeq = n => {
let array=[]
for (let i=n; i >0; --i){
array.push(i);
}
  return array;
};

const {d, b: {c}} = {d: 1, b: {c: 2}};

//KATA: using arc length of a circle to calculate area
const squareArea=(A)=>{
  let r= A*2/ Math.PI
  let area= r*r
  return Math.round(area *100)/100;
  }

  //KATA: Triple trouble -> mixing values from each string given
  const tripleTrouble=(one, two, three)=>{
let result=""
for(let i=0; i< one.length; i++){
  result += one[i]+two[i]+three[i]
}
  return result;
 }

 //KATA: Finding the smallest integer in the array
 function findSmallestInt(arr) {

  return Math.min.apply(null,arr);
}

or 

const findSmallestInt=(arr)=> {
return Math.min(...arr)
}
//kata: Collinearity
const collinearity=(x1, y1, x2, y2)=>{
  return x1 * y2 === x2 * y1;
}

//KATA: Trimming and string template
function fiveLine(s){
 let str= s.trim()
let result = []
for (let i=1; i <=5; i++){
  result.push(str.repeat(i))
}
  
  return result.join('\n')
}

// KATA: Returning the n elements
const take=(arr, n) =>{
switch(arr,n){
    case 'n === 0': return []
    default: return arr.slice(0,n)
}
}

//KATA :Check if a list includes an item
const include=(arr, item)=> arr.includes(item) ? true : false;

//KATA: Will there be enough space?
const enough =(cap, on, wait)=> {
  const nbrTohold= on + wait
  const busNotHold= cap-nbrTohold
  if (on < cap && nbrTohold < cap){
    return 0
  }
  return -(busNotHold)
  
}

//KATA: Sum of all arguments 
function sum(){
  let total = 0
  for (const num of arguments){
    total +=num
  }
  return total;
}


//KATA: magic three

const isMagicThree = (numbers) => {

    for (let i = 0; i < numbers.length; i++) {

        for (let j = 0; j < numbers.length; j++) {

            for (let k = 0; k < numbers.length; k++) {

                if (numbers[i] + numbers[j] + numbers[k] === 0) {
                    return true;
                }

            }
        }
    }

    return false;
};

//KATA: Basic variable assignment
let x = "code";
let b = "wa.rs";
let name = x + b;

//KATA: Ordering words
const orderWord=(s)=>{
  
  if (s === null || s.length === 0) {
  return "Invalid String!"
} 
  else {
  let sToA = s.split("")
  return sToA.sort().join("")
}
}

//KATA: Sum all arrays
const arraySum=(arr)=> {
  let flatArr = arr.flat(Infinity)

  return flatArr.reduce((a,b)=> {
if (typeof b === 'number' && !Number.isNaN(b)){
    return a + b
  }else {
  return a
  }},0)

}

//Create a function that returns the first non-repeating character in a string.

const noRepeat=(str)=>{
  let count = {}
  for (let char of str) {
    count[char] = (count[char] || 0) + 1;
  }
  
  for(let char of str ){
    if (count[char] === 1 ){
      return char;
    }
  }
  return null
}

console.log(noRepeat("fyxoweeerrrf"))

//what's the outcome?
let y= 5;
console.log(y++);//the addition is done after the y has been logged into console, that's why this two first lines print 5, 
//but with addition of console.log(y) you see 6
console.log(++y);//the addition is done before the number can reach the console,
// when this line is tgthr with the line before it, 
//it looks like we added 2, yet, it's that 6 that gets the addition of another 1



//Count odd numbers below n
const oddCount=(n)=>{
  
let odd= 1
let count = 0

while (odd < n ){
  odd +=2
  count +=1
}
  return count 
}
//Above verssion won't work for large tests, 
//so we can use a simple math formula to get the same result
const oddCount2=(n)=>{
return Math.floor(n/2)
}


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


