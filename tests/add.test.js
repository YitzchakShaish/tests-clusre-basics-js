import assert from "node:assert";

import {describe, test} from "node:test";
import { add, getAge, maxOrNull, sumTo } from "../try.js";


// describe("getAge function", () => {
//     test("should return correct age for year 2000", () => {
//         assert.strictEqual(getAge(2000), 25);
//     });
//     test("should return correct age for year 1990", () => {
//         assert.strictEqual(getAge(1990), 35);
//     });
// });

// describe("add function", () => {
//     test("2+3", () => {
//         assert.strictEqual(add(2,3), 5)
//     })
//     test("0+0", () => {
//         assert.strictEqual(add(0,0), 0)
//     })
//      test("0+0 string", () => {
//         assert.strictEqual(add("0","0"), 0)
//     })
// })

describe("sumTo function", () => {
    test("n =0", () => {
        assert.strictEqual(sumTo(0), 0)
    })
      test("Negative → treat as empty", () => {
        assert.strictEqual(sumTo(-2), 0)
    })
      test("1+2+3+4", () => {
        assert.strictEqual(sumTo(4), 10)
    })
})

describe("maxOrNull", () => {
    test("[1, 2, 3]", () => {
        assert.strictEqual(maxOrNull([1,2,3]), 3)
    })
      test("[]", () => {
        assert.strictEqual(maxOrNull([]), null)
    })
      test("[-5, -2]", () => {
        assert.strictEqual(maxOrNull([-5, -2]),-2)
    })
        test("[`a`, -2]", () => {
        assert.strictEqual(maxOrNull([`a`, -2]),-2)
    })
}
)

describe("findObjectByValue", () => {
    assert.strictEqual()
})