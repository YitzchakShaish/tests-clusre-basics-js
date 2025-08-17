import assert from 'node:test';

const fns = [];


for (var i = 0; i < 3; i++) {
    const num = i;
    const f = () => {
        console.log(num);
    };
    fns.push(f);
}

fns.forEach((f) => f());


export function getAge(year) {
    return 2025 - year;
}


export function add(a, b) {
    if (a === "0" & b === "0") return 0;
    return a + b;
}
export function sumTo(n) {
    let s = 0;
    for (let i = 1; i <= n; i++) {
        //add = כדי לקבל גם את המספר האחרון..
        s += i;
    }
    return s;
}

export function maxOrNull(arr) {
    let max = arr[0];

    //הגדרתי שהוא שווה לאיבר הראשון כי במינוס הוא היה נותן את ה0 שהוא יותר גדול ממספר שלילי.
    for (const x of arr) if (x > max) max = x;
    return arr.length ? max : null;
}

export function findObjectByValue(objArr, value) {
    objArr.forEach(obj => {
        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
                const element = obj[key];
                if (element === value) {
                    return obj;
                }
            }
        }
    })
    return "not found";
}