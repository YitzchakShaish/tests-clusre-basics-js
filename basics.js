let a = "yitzchak shaish";
let b = "razy shaish";


function swepNames() {
    [a, b] = [b, a];
    console.log({ a, b });

}
swepNames();

const x = [['s', 'b', 'x', 'x', 'z'], ['s', 'b', 'X', 'x', 'z'], ['s', 'b', 'k', 'x', 'a'], ['s', 'b', 'k', 'x', 'g'], ['s', 'b', 'k', 'x', 'X']];
let count = 0

x.forEach(x => {
    x.forEach(element => {
        if (element === 'x')
            count++;

    });

});

console.log(count);

// מטרה: גישה ורישום שם הילד השלישי מאובייקט מקונן:
let family = { parents: {}, children: [{ name: "Ali" }, { name: "Lea" }, { name: "Mona" }] };

console.log(family.children[2].name);

let nams = '';
family.children.forEach(n => {
    nams += n.name + ',';
});
console.log(`names:` + nams);


const numbers = [2, 3, 4, 5, 6, 6]

function reverser(array) {
    const arrayR = [];
    for (let i = array.length - 1; i > 0; i--) {
        arrayR.push(array[i]);

    }
    console.log(`arrayR: ` + arrayR);

}

reverser(numbers)


const mixedArray = [
    42,               // number
    "hello",          // string
    null,             // null
    { name: "Avi" },  // object
    true,             // boolean
    false,            // boolean
    99,               // number
    "world",          // string
    null,             // null
    { id: 123 },      // object
    "JS",             // string
];


let num = 0;
let str = 0;
let obj = 0;
let bool = 0;

mixedArray.forEach(element => {
    if (typeof element === 'string') {
        str++
    }
    if (typeof element === 'number') {
        num++
    }
    if (typeof element === 'boolean') {
        bool++
    }
    if (typeof element === 'object' && element !== null) {
        obj++
    }

});

console.log({ num, str, bool, obj });
console.log(`null: ` + (mixedArray.length - (num + str + bool + obj)));


//Goal: From a number array, manually create a new array of numbers &gt; 100.
// Twist: Track how many comparisons were made.





function filterNumbers(arr, cb = (n) => { return n < 100 }) {
    const filerN = []

    arr.forEach(element => {
        if (cb(element)) {
            console.log(`el:` + element);
            filerN.push(element)

        }
    });
    console.log({ filerN });


}

filterNumbers([2, 3, 4, 200, 1000], (n) => n > 30)


// Section 7: Conditional Object Filler

// Goal: Create an object with keys &quot;even&quot; and &quot;odd&quot;, and push numbers 1–50 into the correct
// array.
// Twist: Count how many are divisible by both 2 and 3.


const sum ={even:[], odd:[]}
let counter = 0;
for (let i = 0; i < 50; i++) {
    if(i %2===0){
     sum.even.push(i);
     if(i%3 ===0) counter++

     }
        
    else sum.odd.push(i);
    
}
console.table({sum});
console.log(`counter: `+counter);


// Section 8: Grid Checker
// Goal: Create a 3x3 grid using nested arrays and mark all diagonal values with &quot;#&quot;.
// Twist: Mark both diagonals (top-left to bottom-right and vice versa).

const grid = [
    ['.', '.', '.','.', '.'],
    ['.', '.', '.','.', '.'],
    ['.', '.', '.','.', '.'],
    ['.', '.', '.','.', '.'],
    ['.', '.', '.' ,'.', '.'],
    ['.', '.', '.' ,'.', '.']];


for (let i = 0; i < grid.length; i++) {
    grid[i][i] = '#'; // Top-left to bottom-right diagonal
    grid[i][grid.length - 1 - i] = '#'; // Top-right to bottom-left diagonal
}
console.table(grid);

