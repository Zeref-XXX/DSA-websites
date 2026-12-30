/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
var checkIfInstanceOf = function (obj, classFunction) {
    // console.log(classFunction.toString());
    // console.log(obj.toString());
    // if (obj.__proto__ == classFunction.prototype) return true;
    // return false;
    if (obj == null || classFunction == null || obj == undefined || classFunction == undefined) return false;
    let proto = Object.getPrototypeOf(obj);
    while (proto != null) {
        if (proto == classFunction.prototype) return true;
        proto = Object.getPrototypeOf(proto);
    }

    return false;
};

/**
 * checkIfInstanceOf(new Date(), Date); // true
 */