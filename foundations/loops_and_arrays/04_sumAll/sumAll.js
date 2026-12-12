const sumAll = function(num1, num2) {
    if([num1, num2].every((num) => (Number.isInteger(num)) && (num > 0))){
        let numRangeArr = [];

        for(let num = Math.min(num1,num2); num <= Math.max(num1,num2); num++){
                numRangeArr.push(num);
        

            }

            let sum = 0;

            for(let num of numRangeArr){
                sum += num;
            }

            return sum
    }
    return `ERROR`
  
};

// Do not edit below this line
module.exports = sumAll;
