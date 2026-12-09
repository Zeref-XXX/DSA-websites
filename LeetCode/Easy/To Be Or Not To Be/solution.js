/**
 * @param {string} val
 * @return {Object}
 */
var expect = function (val) {
    const throwMsg = (msg) => { throw new Error(msg) }
    return {
        toBe: (num) => {
            return num === val ? true : throwMsg("Not Equal")
        },
        notToBe: (num) => {
            return num !== val ? true : throwMsg("Equal")
        }
    }

};

/**
 * expect(5).toBe(5); // true
 * expect(5).notToBe(5); // throws "Equal"
 */