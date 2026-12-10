const h1=document.createElement('h1');
h1.innerHTML="Hello From JS";
console.log(h1);
document.body.appendChild(h1);

// use of import and export in JS-
import arr from './app.js'; // in default export we can use any name while importing the variable from another file. Here we are using arr as the name of the array which is exported from app.js file. 
console.log(arr); // will print the array [1,2,3,4,5] imported from app.js in the console of the website.

import {arr2} from './app.js';
console.log(arr2); // will print the array [6,7,8,9,10] imported from app.js in the console of the website.

import naam from './test.js';
console.log(naam); // will print the string "Umang" imported from test.js in the console of the website.


// Real DOM vs Virtual DOM-
// Virtual DOM lightweight copy hota hai real DOM ka and react mei virtual DOM ka use hota hai. React mei jab bhi hum koi changes karte hai, 
// toh virtual DOM mei changes hote hai and phir virtual DOM aur real DOM ko compare kiya jata hai. Agar dono mei koi difference hota hai, toh 
// sirf wahi changes real DOM mei reflect hote hai. Isse website ki performance improve hoti hai.