/**
 * @param {Function} fn
 * @return {Function}
 */
var once = function (fn) {
    let call = 0;
    return function (...args) {
        // console.log(args);
        if (call == 0) {
            call++;
            let value = fn(...args)
          
            return value;
        }
        else return undefined;
    }


};

/**
 * let fn = (a,b,c) => (a + b + c)
 * let onceFn = once(fn)
 *
 * onceFn(1,2,3); // 6
 * onceFn(2,3,6); // returns undefined without calling fn
 */
