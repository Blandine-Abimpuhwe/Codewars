/*There are some stones on Bob's table in a row, and each of them can be red, green or blue, indicated by the characters R, G, and B.

Help Bob find the minimum number of stones he needs to remove from the table so that the stones in each pair of adjacent stones have different colors.

Examples:

"RGBRGBRGGB"   => 1
"RGGRGBBRGRR"  => 3
"RRRRGGGGBBBB" => 9
*/

const solve=(stones)=> {
 let stonesArr= stones.split('') 
 // this line is not necessary, since for--of loop can iterate through a string,
 //  but I used it to make the code more readable
 let count=0 
 let previous = null // since it's outside of the block, its value survives from one loop cycle to the next
 for(let char of stonesArr){
   if(previous === char){ // takes the value of the current character 
     count ++
   }
   previous = char
    // since it holds the memory of the previous character,(it holds the memory bcs it's outside of the loop block), 
    // it can be compared to the current character in the next loop cycle
    // (it's compared to the next current character)
 }
 return count
}