/**
 * @param {number} rowsCount
 * @param {number} colsCount
 * @return {Array<Array<number>>}
 */
Array.prototype.snail = function (rowsCount, colsCount) {
    if (rowsCount * colsCount !== this.length) return []

    else {
        // let ans = [[]]
        const ans=Array.from({length:rowsCount},()=>[]);
        let goingDown = true;
        let index = 0;
        let i = 0;
        let j = 0;
        while (index < this.length && j<colsCount) {
            if (goingDown) {
                i = 0;
                while (i < rowsCount) {
                    ans[i][j] = this[index]
                    i++; index++;
                }
            }
            else {
                i = rowsCount - 1;
                while (i >= 0) {
                    ans[i][j] = this[index]
                    i--; index++;
                }
            }
            goingDown = !goingDown;
            j++;

        }
    return ans;
    }
}

/**
 * const arr = [1,2,3,4];
 * arr.snail(1,4); // [[1,2,3,4]]
 */