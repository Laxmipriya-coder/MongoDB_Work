// Find the first non-repeating character in a given string.
// Input : "swiss"
// Expected output : "w"

// One Approach
// function firstNonRepeating(str){
//     let count = {};
//     for(let char of str){
//         count[char] = (count[char] || 0) + 1
//     }
//     for(let char of str){
//         if(count[char] === 1){
//             return char;
//         }
//     }
//     return null;
// }
// console.log(firstNonRepeating("swiss"));


// Second Approach
// function firstNonRepeating(str){
//     let mapp = new Map();
//     for(let char of str){
//         mapp.set(char,(mapp.get(char) || 0 ) + 1) 
//     }
//     for(let char of str){
//         if(mapp.get(char) === 1){
//             return char
//         }
//     }
//     return null
// }
// console.log(firstNonRepeating("swiss"));