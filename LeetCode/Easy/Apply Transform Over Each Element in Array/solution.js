/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function (arr, fn) {
    let newArr = [];
    let i = 0;
    for (element of arr) {
        newArr.push(fn(element, i));
        i++;
    }
    return newArr;
};